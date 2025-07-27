#!/bin/bash

# AI-Powered Architecture Template Quick Setup Script
# This script helps you quickly set up the template in your project

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to check prerequisites
check_prerequisites() {
    print_status "Checking prerequisites..."
    
    # Check for Git
    if ! command_exists git; then
        print_error "Git is required but not installed. Please install Git first."
        exit 1
    fi
    
    # Check for VS Code (optional but recommended)
    if command_exists code; then
        print_success "VS Code found - AI prompts will work optimally"
    else
        print_warning "VS Code not found - some AI features may not work optimally"
    fi
    
    # Check for Node.js (for MCP servers)
    if command_exists node; then
        NODE_VERSION=$(node --version)
        print_success "Node.js found: $NODE_VERSION"
    else
        print_warning "Node.js not found - MCP servers will need Node.js to run"
    fi
    
    print_success "Prerequisites check completed"
}

# Function to display welcome message
show_welcome() {
    echo ""
    echo "╔═══════════════════════════════════════════════════════════════╗"
    echo "║                                                               ║"
    echo "║        🚀 AI-Powered Architecture Template Setup 🚀          ║"
    echo "║                                                               ║"
    echo "║  Transform your development workflow with intelligent tools   ║"
    echo "║                                                               ║"
    echo "╚═══════════════════════════════════════════════════════════════╝"
    echo ""
}

# Function to show setup options
show_setup_options() {
    echo "🎯 Setup Options:"
    echo ""
    echo "1. 🔧 Full Setup (Recommended) - Copy all components"
    echo "2. 📝 Prompts Only - Copy AI prompts for GitHub Copilot"
    echo "3. 🔌 MCP Servers Only - Copy Model Context Protocol servers"
    echo "4. 📚 Toolkits Only - Copy professional development toolkits"
    echo "5. 🧠 Modes Only - Copy intelligent development modes"
    echo "6. 📖 Documentation Only - Copy guides and references"
    echo "7. 🎨 Custom Selection - Choose specific components"
    echo ""
    read -p "Please select an option (1-7): " SETUP_OPTION
}

# Function to copy prompts
copy_prompts() {
    print_status "Copying AI prompts..."
    
    if [ -d ".github/copilot" ]; then
        print_warning ".github/copilot directory already exists"
        read -p "Do you want to overwrite? (y/N): " OVERWRITE
        if [[ ! $OVERWRITE =~ ^[Yy]$ ]]; then
            print_status "Skipping prompts copy"
            return
        fi
    fi
    
    mkdir -p .github/copilot/prompts
    cp -r template/.github/copilot/prompts/* .github/copilot/prompts/
    print_success "AI prompts copied successfully"
}

# Function to copy MCP servers
copy_mcp_servers() {
    print_status "Copying MCP servers..."
    
    mkdir -p .github/copilot/mcp-servers
    cp -r template/.github/copilot/mcp-servers/* .github/copilot/mcp-servers/
    print_success "MCP servers copied successfully"
}

# Function to copy toolkits
copy_toolkits() {
    print_status "Copying professional toolkits..."
    
    mkdir -p .github/copilot/tools
    cp -r template/.github/copilot/tools/* .github/copilot/tools/
    print_success "Professional toolkits copied successfully"
}

# Function to copy modes
copy_modes() {
    print_status "Copying intelligent modes..."
    
    mkdir -p .github/copilot/modes
    cp -r template/.github/copilot/modes/* .github/copilot/modes/
    print_success "Intelligent modes copied successfully"
}

# Function to copy documentation
copy_documentation() {
    print_status "Copying documentation..."
    
    mkdir -p docs
    cp -r template/docs/* docs/
    print_success "Documentation copied successfully"
}

# Function to copy GitHub templates
copy_github_templates() {
    print_status "Copying GitHub templates..."
    
    mkdir -p .github/ISSUE_TEMPLATE
    cp -r template/.github/ISSUE_TEMPLATE/* .github/ISSUE_TEMPLATE/
    
    if [ ! -f ".github/PULL_REQUEST_TEMPLATE.md" ]; then
        cp template/.github/PULL_REQUEST_TEMPLATE.md .github/
    fi
    
    if [ ! -f ".github/CONTRIBUTING.md" ]; then
        cp template/.github/CONTRIBUTING.md .github/
    fi
    
    if [ ! -f ".github/SECURITY.md" ]; then
        cp template/.github/SECURITY.md .github/
    fi
    
    print_success "GitHub templates copied successfully"
}

# Function to setup VS Code configuration
setup_vscode_config() {
    print_status "Setting up VS Code configuration..."
    
    mkdir -p .vscode
    
    # Create settings.json if it doesn't exist
    if [ ! -f ".vscode/settings.json" ]; then
        cat > .vscode/settings.json << 'EOF'
{
    "github.copilot.enable": {
        "*": true,
        "yaml": true,
        "plaintext": true,
        "markdown": true
    },
    "files.associations": {
        "*.copilot-prompt": "markdown"
    },
    "workbench.colorCustomizations": {
        "activityBar.background": "#1e40af",
        "activityBar.foreground": "#ffffff"
    }
}
EOF
        print_success "VS Code settings created"
    else
        print_warning "VS Code settings already exist - skipping"
    fi
}

# Function to perform full setup
full_setup() {
    print_status "Performing full setup..."
    
    copy_prompts
    copy_mcp_servers
    copy_toolkits
    copy_modes
    copy_documentation
    copy_github_templates
    setup_vscode_config
    
    print_success "Full setup completed!"
}

# Function to perform custom setup
custom_setup() {
    echo ""
    echo "🎨 Custom Component Selection:"
    echo ""
    
    read -p "Copy AI prompts? (Y/n): " COPY_PROMPTS
    read -p "Copy MCP servers? (Y/n): " COPY_MCP
    read -p "Copy toolkits? (Y/n): " COPY_TOOLKITS
    read -p "Copy modes? (Y/n): " COPY_MODES
    read -p "Copy documentation? (Y/n): " COPY_DOCS
    read -p "Copy GitHub templates? (Y/n): " COPY_GITHUB
    read -p "Setup VS Code config? (Y/n): " SETUP_VSCODE
    
    echo ""
    
    if [[ ! $COPY_PROMPTS =~ ^[Nn]$ ]]; then
        copy_prompts
    fi
    
    if [[ ! $COPY_MCP =~ ^[Nn]$ ]]; then
        copy_mcp_servers
    fi
    
    if [[ ! $COPY_TOOLKITS =~ ^[Nn]$ ]]; then
        copy_toolkits
    fi
    
    if [[ ! $COPY_MODES =~ ^[Nn]$ ]]; then
        copy_modes
    fi
    
    if [[ ! $COPY_DOCS =~ ^[Nn]$ ]]; then
        copy_documentation
    fi
    
    if [[ ! $COPY_GITHUB =~ ^[Nn]$ ]]; then
        copy_github_templates
    fi
    
    if [[ ! $SETUP_VSCODE =~ ^[Nn]$ ]]; then
        setup_vscode_config
    fi
    
    print_success "Custom setup completed!"
}

# Function to show next steps
show_next_steps() {
    echo ""
    echo "🎉 Setup Complete! Here's what to do next:"
    echo ""
    echo "📝 Quick Start:"
    echo "   1. Open VS Code in this directory: code ."
    echo "   2. Install GitHub Copilot extension if not already installed"
    echo "   3. Review the documentation in the docs/ folder"
    echo "   4. Try using an AI prompt from .github/copilot/prompts/"
    echo ""
    echo "📚 Key Resources:"
    echo "   • docs/ARCHITECT_GUIDE.md - Complete architecture guide"
    echo "   • docs/DEVELOPER_GUIDE.md - Developer getting started guide"
    echo "   • docs/COMPONENT_REFERENCE.md - All available components"
    echo "   • docs/QUICK_START.md - Rapid setup and usage guide"
    echo ""
    echo "🔧 MCP Servers:"
    if [ -d ".github/copilot/mcp-servers" ]; then
        echo "   • Azure Integration Server: .github/copilot/mcp-servers/azure-integration/"
        echo "   • GitHub Integration Server: .github/copilot/mcp-servers/github-integration/"
        echo "   • Architecture Intelligence: .github/copilot/mcp-servers/architecture-intelligence/"
        echo "   • See docs/MCP_SETUP.md for configuration instructions"
    else
        echo "   • MCP servers not installed - run setup again with option 3 or 1"
    fi
    echo ""
    echo "🚀 Ready to accelerate your architecture development!"
    echo ""
}

# Main setup function
main() {
    show_welcome
    check_prerequisites
    
    # Check if we're in a template directory
    if [ ! -d "template" ]; then
        print_error "Template directory not found. Please run this script from the template root directory."
        exit 1
    fi
    
    show_setup_options
    
    case $SETUP_OPTION in
        1)
            full_setup
            ;;
        2)
            copy_prompts
            ;;
        3)
            copy_mcp_servers
            ;;
        4)
            copy_toolkits
            ;;
        5)
            copy_modes
            ;;
        6)
            copy_documentation
            ;;
        7)
            custom_setup
            ;;
        *)
            print_error "Invalid option selected"
            exit 1
            ;;
    esac
    
    show_next_steps
}

# Run main function
main
