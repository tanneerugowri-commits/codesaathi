const express = require('express');
const router = express.Router();
const fs = require('fs');
const { exec } = require('child_process');
const crypto = require('crypto');
const path = require('path');

const TEMP_DIR = path.join(__dirname, '..', 'temp_execution');

const cleanupFiles = (files) => {
    files.forEach((f) => {
        if (fs.existsSync(f)) {
            try { fs.unlinkSync(f); } catch (e) { }
        }
    });
};

router.post('/hint', (req, res) => {
    const { code, language, hintLevel } = req.body;
    if (!code || !language) return res.json({ hint: "Please write some code first." });

    const fileId = crypto.randomUUID();

    const analyzeError = (errorMsg) => {
        const lowerErr = errorMsg.toLowerCase();
        let hint1, hint2, hint3, correctedCode = code;

        if (language === 'c') {
            if (lowerErr.includes("expected ';'") || lowerErr.includes("expected ',' or ';'")) {
                hint1 = "Wait, it looks like you missed a semicolon ';' somewhere.";
                hint2 = "Check the lines mentioned in the error or the end of your statements for missing semicolons.";
                hint3 = "Here is the code with a suggested fix for semicolons:";
                // Add semicolons to common C functions that might be missing them
                correctedCode = code.replace(/(printf\(.*?\))(?!\s*;)/g, "$1;");
            } else if (lowerErr.includes("undefined reference to `main'") || !code.toLowerCase().includes("main")) {
                hint1 = "Your C program doesn't have a starting point.";
                hint2 = "Every C program must have a main() function to run.";
                hint3 = "Here is how you wrap your code in a main function:";
                correctedCode = `#include <stdio.h>\n\nint main() {\n${code.split('\\n').map(l => '  ' + l).join('\\n')}\n  return 0;\n}`;
            } else if (lowerErr.includes("undeclared")) {
                hint1 = "You're using something that hasn't been declared yet.";
                hint2 = "Make sure you define your variables before using them, and include right headers like <stdio.h>.";
                hint3 = "Check your declarations. Keep in mind C requires variable types.";
            } else {
                hint1 = "There's a compilation error in your syntax.";
                hint2 = "The compiler caught this: " + errorMsg.split('\n')[0];
                hint3 = "Review your syntax carefully. Here is your code:";
            }
        } else {
            // Python analysis
            if (lowerErr.includes("syntaxerror")) {
                hint1 = "You have a syntax error.";
                hint2 = "Check for missing colons at the end of if/for/while, or mismatched parentheses.";
                hint3 = "Here is a corrected template based on your code:";

                // Fix common python syntax issues like missing parentheses and colons
                let fixedLines = code.split('\n');
                for (let i = 0; i < fixedLines.length; i++) {
                    let line = fixedLines[i];

                    // Fix unclosed parens
                    let openParens = (line.match(/\(/g) || []).length;
                    let closeParens = (line.match(/\)/g) || []).length;
                    if (openParens > closeParens) {
                        line = line + ")".repeat(openParens - closeParens);
                    }

                    // Fix missing colons for blocks
                    let trimmed = line.trim();
                    if ((trimmed.startsWith("def ") || trimmed.startsWith("if ") || trimmed.startsWith("elif ") || trimmed === "else" || trimmed.startsWith("for ") || trimmed.startsWith("while ")) && !trimmed.endsWith(":")) {
                        line = line + ":";
                    }

                    // Fix python2 style print
                    if (trimmed.match(/^print\s+["'].*["']$/)) {
                        line = line.replace(/print\s+(.*)/, "print($1)");
                    }

                    fixedLines[i] = line;
                }
                correctedCode = fixedLines.join('\n');

            } else if (lowerErr.includes("indentationerror")) {
                hint1 = "Python is strict about spaces. You have an indentation error.";
                hint2 = "Make sure everything inside loops and if statements is properly indented (usually 4 spaces).";
                hint3 = "Adjust your indentation. Python relies on formatting instead of brackets.";
            } else if (lowerErr.includes("nameerror")) {
                hint1 = "You used a variable or function that hasn't been defined yet.";
                hint2 = "Define your variables or import necessary modules before using them.";
                hint3 = "Check your names and variables. Have you defined everything?";
            } else {
                hint1 = "There's an error in your logic or syntax.";
                const lines = errorMsg.trim().split('\n');
                hint2 = "The interpreter says: " + lines[lines.length - 1];
                hint3 = "Review your logic and syntax. Here's your code so far:";
            }
        }

        if (hintLevel === 1) return { hint: hint1 };
        if (hintLevel === 2) return { hint: hint2 };
        if (hintLevel === 3) return { hint: hint3, correctedCode };
        return { hint: "" };
    };

    if (language === 'python' || language === 'python3') {
        const filePath = path.join(TEMP_DIR, `${fileId}-hint.py`);
        fs.writeFileSync(filePath, code);

        exec(`python "${filePath}"`, { timeout: 5000 }, (error, stdout, stderr) => {
            cleanupFiles([filePath]);
            if (error || stderr) {
                return res.json(analyzeError(stderr || error?.message || "Error"));
            }
            res.json({ hint: "Your code runs perfectly with no errors! Click 'Check' to run it." });
        });
    } else if (language === 'c') {
        const srcPath = path.join(TEMP_DIR, `${fileId}-hint.c`);
        const exePath = path.join(TEMP_DIR, `${fileId}-hint.exe`);
        fs.writeFileSync(srcPath, code);

        exec(`gcc "${srcPath}" -o "${exePath}"`, { timeout: 5000 }, (compileError, stdout, stderr) => {
            if (compileError) {
                cleanupFiles([srcPath]);
                return res.json(analyzeError(stderr || compileError.message));
            }

            exec(`"${exePath}"`, { timeout: 3000 }, (runError, runStdout, runStderr) => {
                cleanupFiles([srcPath, exePath]);
                if (runError || runStderr) {
                    return res.json(analyzeError(runStderr || runError.message));
                }
                res.json({ hint: "Your code is completely correct and runs fine! Click 'Check'." });
            });
        });
    } else {
        res.json({ hint: "Unsupported language." });
    }
});

router.post('/run', (req, res) => {
    const { code, language } = req.body;
    if (!code || !language) return res.json({ result: 'NO' });

    const fileId = crypto.randomUUID();

    if (language === 'python' || language === 'python3') {
        const filePath = path.join(TEMP_DIR, `${fileId}-err.py`);
        fs.writeFileSync(filePath, code);

        exec(`python "${filePath}"`, { timeout: 5000 }, (error) => {
            cleanupFiles([filePath]);
            if (error) {
                return res.json({ result: 'NO' });
            }
            res.json({ result: 'YES' });
        });
    } else if (language === 'c') {
        const srcPath = path.join(TEMP_DIR, `${fileId}-err.c`);
        const exePath = path.join(TEMP_DIR, `${fileId}-err.exe`);
        fs.writeFileSync(srcPath, code);

        exec(`gcc "${srcPath}" -o "${exePath}"`, { timeout: 5000 }, (compileError) => {
            if (compileError) {
                cleanupFiles([srcPath]);
                return res.json({ result: 'NO' });
            }

            exec(`"${exePath}"`, { timeout: 5000 }, (runError) => {
                cleanupFiles([srcPath, exePath]);
                if (runError) {
                    return res.json({ result: 'NO' });
                }
                res.json({ result: 'YES' });
            });
        });
    } else {
        res.json({ result: 'NO' });
    }
});

module.exports = router;
