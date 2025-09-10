#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Publishing Shopping Cart Library...\n');

// Check if dist folder exists
if (!fs.existsSync('dist')) {
    console.log('❌ dist folder not found. Building...');
    execSync('npm run build', { stdio: 'inherit' });
}

// Check if logged in to npm
try {
    execSync('npm whoami', { stdio: 'pipe' });
} catch (error) {
    console.log('❌ Not logged in to npm. Please run: npm login');
    process.exit(1);
}

// Check if package name is updated
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
if (packageJson.name.includes('your-username')) {
    console.log('❌ Please update package.json with your actual username and repository info');
    console.log('   - Change @your-username to your npm username');
    console.log('   - Update repository URL');
    console.log('   - Update author email');
    process.exit(1);
}

// Publish
try {
    console.log('📦 Publishing to npm...');
    execSync('npm publish --access public', { stdio: 'inherit' });
    console.log('✅ Published successfully!');
    console.log(`📦 Package: ${packageJson.name}@${packageJson.version}`);
    console.log(`🔗 Install: npm install ${packageJson.name}`);
} catch (error) {
    console.log('❌ Publish failed:', error.message);
    process.exit(1);
}
