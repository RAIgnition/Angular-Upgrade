#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');
const UpgradeManager = require('../lib/UpgradeManager');

program
  .description('Create an upgrade pull request')
  .option('-r, --repo <repo>', 'Repository in format owner/repo')
  .option('-f, --framework <framework>', 'Framework to upgrade (angular or react)')
  .option('-v, --version <version>', 'Target version')
  .parse();

const options = program.opts();

if (!options.repo || !options.framework || !options.version) {
  console.error(chalk.red('✗ Error: Missing required options'));
  console.log(chalk.gray('Usage: npm run upgrade -- --repo owner/repo --framework angular --version 18.0.0'));
  process.exit(1);
}

const [owner, repo] = options.repo.split('/');

(async () => {
  try {
    const manager = new UpgradeManager();
    
    console.log(chalk.blue(`\n🚀 Creating upgrade PR...\n`));
    console.log(chalk.cyan(`  Repository: ${owner}/${repo}`));
    console.log(chalk.cyan(`  Framework: ${options.framework}`));
    console.log(chalk.cyan(`  Target Version: ${options.version}\n`));
    
    const pr = await manager.createUpgradePR({
      owner,
      repo,
      framework: options.framework,
      newVersion: options.version
    });
    
    console.log(chalk.green('✓ Upgrade PR created successfully!\n'));
    console.log(chalk.cyan(`  PR #${pr.number}: ${pr.title}`));
    console.log(chalk.cyan(`  Branch: ${pr.branch}`));
    console.log(chalk.cyan(`  URL: ${pr.url}\n`));
    
    process.exit(0);
  } catch (error) {
    console.error(chalk.red(`\n✗ Error: ${error.message}\n`));
    process.exit(1);
  }
})();
