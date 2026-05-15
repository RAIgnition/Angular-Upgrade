# Angular & React Upgrade Agent 🚀

An intelligent automation tool that detects current Angular and React versions in your GitHub repositories and creates automated pull requests to upgrade them to the latest versions with intelligent breaking change handling.

## Features ✨

- 🔍 **Automated Version Detection** - Scans `package.json` and detects current Angular/React versions
- 📦 **Smart Upgrade Management** - Identifies compatible upgrade paths and breaking changes
- 🤖 **AI-Powered Agent** - Uses GitHub Actions and custom logic for autonomous upgrades
- 🔗 **Multi-Repository Support** - Batch process multiple repositories
- 📊 **Breaking Change Detection** - Analyzes migration guides for major versions
- 🛠️ **Dependency Resolution** - Auto-resolves compatible versions across dependencies
- 📝 **Comprehensive Reporting** - Generates detailed upgrade reports and PR descriptions
- 🔐 **GitHub Integration** - Native GitHub API integration for PR creation

## Installation

### Prerequisites
- Node.js 16+
- GitHub Token with `repo` and `workflow` permissions

### Setup

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Add your GitHub token to .env
GITHUB_TOKEN=your_token_here
```

## Usage

### 1. Detect Current Versions

```bash
npm run detect -- --repo RAIgnition/findyournumber
```

### 2. Create Upgrade Pull Request

```bash
npm run upgrade -- --repo RAIgnition/findyournumber --framework angular --version 18.0.0
```

### 3. Check All Configured Repositories

```bash
npm run check-versions
```

## Configuration

Edit `angular-upgrade.config.js` to customize upgrade strategies and target repositories.

## How It Works

1. **Detection Phase** - Fetches `package.json` and checks npm registry for updates
2. **Analysis Phase** - Identifies breaking changes and compatibility requirements
3. **Upgrade Phase** - Creates feature branch, updates dependencies, commits changes
4. **PR Creation** - Generates detailed PR with migration guides

## License

MIT
