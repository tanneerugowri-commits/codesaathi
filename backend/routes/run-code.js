const express = require('express');
const router = express.Router();
const fs = require('fs');
const { exec } = require('child_process');
const crypto = require('crypto');
const path = require('path');

const TEMP_DIR = path.join(__dirname, '..', 'temp_execution');

// Utility to clean up files
const cleanupFiles = (files) => {
    files.forEach((f) => {
        if (fs.existsSync(f)) {
            try { fs.unlinkSync(f); } catch (e) { }
        }
    });
};

router.post('/', (req, res) => {
    const { code, language } = req.body;

    if (!code || !language) {
        return res.status(400).json({ error: 'Code and language are required' });
    }

    const fileId = crypto.randomUUID();

    if (language === 'python' || language === 'python3') {
        const filePath = path.join(TEMP_DIR, `${fileId}.py`);
        fs.writeFileSync(filePath, code);

        exec(`python "${filePath}"`, { timeout: 5000 }, (error, stdout, stderr) => {
            cleanupFiles([filePath]);

            if (error) {
                return res.json({ error: true, output: stderr || error.message });
            }
            res.json({ error: false, output: stdout });
        });
    }
    else if (language === 'c') {
        const srcPath = path.join(TEMP_DIR, `${fileId}.c`);
        const exePath = path.join(TEMP_DIR, `${fileId}.exe`);
        fs.writeFileSync(srcPath, code);

        exec(`gcc "${srcPath}" -o "${exePath}"`, { timeout: 5000 }, (compileError, compileStdout, compileStderr) => {
            if (compileError) {
                cleanupFiles([srcPath]);
                return res.json({ error: true, output: compileStderr || compileError.message });
            }

            exec(`"${exePath}"`, { timeout: 5000 }, (runError, runStdout, runStderr) => {
                cleanupFiles([srcPath, exePath]);
                if (runError) {
                    return res.json({ error: true, output: runStderr || runError.message });
                }
                res.json({ error: false, output: runStdout });
            });
        });
    }
    else {
        res.status(400).json({ error: 'Unsupported language' });
    }
});

module.exports = router;
