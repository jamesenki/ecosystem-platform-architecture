@echo off
setlocal enabledelayedexpansion

:: AI-Powered Architecture Template Quick Setup Script (Windows)
:: This script helps you quickly set up the template in your project

title AI-Powered Architecture Template Setup

:: Color codes for Windows
set "RED=[91m"
set "GREEN=[92m"
set "YELLOW=[93m"
set "BLUE=[94m"
set "NC=[0m"

:: Function to print colored output
:print_status
echo %BLUE%[INFO]%NC% %~1
goto :eof

:print_success
echo %GREEN%[SUCCESS]%NC% %~1
goto :eof

:print_warning
echo %YELLOW%[WARNING]%NC% %~1
goto :eof

:print_error
echo %RED%[ERROR]%NC% %~1
goto :eof

:: Function to check if command exists
:command_exists
where %1 >nul 2>&1
goto :eof

:: Function to check prerequisites
:check_prerequisites
call :print_status "Checking prerequisites..."

:: Check for Git
call :command_exists git
if errorlevel 1 (
    call :print_error "Git is required but not installed. Please install Git first."
    pause
    exit /b 1
)

:: Check for VS Code (optional but recommended)
call :command_exists code
if not errorlevel 1 (
    call :print_success "VS Code found - AI prompts will work optimally"
) else (
    call :print_warning "VS Code not found - some AI features may not work optimally"
)

:: Check for Node.js (for MCP servers)
call :command_exists node
if not errorlevel 1 (
    for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
    call :print_success "Node.js found: !NODE_VERSION!"
) else (
    call :print_warning "Node.js not found - MCP servers will need Node.js to run"
)

call :print_success "Prerequisites check completed"
goto :eof

:: Function to display welcome message
:show_welcome
echo.
echo ╔═══════════════════════════════════════════════════════════════╗
echo ║                                                               ║
echo ║        🚀 AI-Powered Architecture Template Setup 🚀          ║
echo ║                                                               ║
echo ║  Transform your development workflow with intelligent tools   ║
echo ║                                                               ║
echo ╚═══════════════════════════════════════════════════════════════╝
echo.
goto :eof

:: Function to show setup options
:show_setup_options
echo 🎯 Setup Options:
echo.
echo 1. 🔧 Full Setup (Recommended) - Copy all components
echo 2. 📝 Prompts Only - Copy AI prompts for GitHub Copilot
echo 3. 🔌 MCP Servers Only - Copy Model Context Protocol servers
echo 4. 📚 Toolkits Only - Copy professional development toolkits
echo 5. 🧠 Modes Only - Copy intelligent development modes
echo 6. 📖 Documentation Only - Copy guides and references
echo 7. 🎨 Custom Selection - Choose specific components
echo.
set /p SETUP_OPTION="Please select an option (1-7): "
goto :eof

:: Function to copy prompts
:copy_prompts
call :print_status "Copying AI prompts..."

if exist ".github\copilot" (
    call :print_warning ".github\copilot directory already exists"
    set /p OVERWRITE="Do you want to overwrite? (y/N): "
    if /i not "!OVERWRITE!"=="y" (
        call :print_status "Skipping prompts copy"
        goto :eof
    )
)

if not exist ".github\copilot\prompts" mkdir ".github\copilot\prompts"
xcopy "template\.github\copilot\prompts\*" ".github\copilot\prompts\" /E /Y >nul 2>&1
call :print_success "AI prompts copied successfully"
goto :eof

:: Function to copy MCP servers
:copy_mcp_servers
call :print_status "Copying MCP servers..."

if not exist ".github\copilot\mcp-servers" mkdir ".github\copilot\mcp-servers"
xcopy "template\.github\copilot\mcp-servers\*" ".github\copilot\mcp-servers\" /E /Y >nul 2>&1
call :print_success "MCP servers copied successfully"
goto :eof

:: Function to copy toolkits
:copy_toolkits
call :print_status "Copying professional toolkits..."

if not exist ".github\copilot\tools" mkdir ".github\copilot\tools"
xcopy "template\.github\copilot\tools\*" ".github\copilot\tools\" /E /Y >nul 2>&1
call :print_success "Professional toolkits copied successfully"
goto :eof

:: Function to copy modes
:copy_modes
call :print_status "Copying intelligent modes..."

if not exist ".github\copilot\modes" mkdir ".github\copilot\modes"
xcopy "template\.github\copilot\modes\*" ".github\copilot\modes\" /E /Y >nul 2>&1
call :print_success "Intelligent modes copied successfully"
goto :eof

:: Function to copy documentation
:copy_documentation
call :print_status "Copying documentation..."

if not exist "docs" mkdir "docs"
xcopy "template\docs\*" "docs\" /E /Y >nul 2>&1
call :print_success "Documentation copied successfully"
goto :eof

:: Function to copy GitHub templates
:copy_github_templates
call :print_status "Copying GitHub templates..."

if not exist ".github\ISSUE_TEMPLATE" mkdir ".github\ISSUE_TEMPLATE"
xcopy "template\.github\ISSUE_TEMPLATE\*" ".github\ISSUE_TEMPLATE\" /E /Y >nul 2>&1

if not exist ".github\PULL_REQUEST_TEMPLATE.md" (
    copy "template\.github\PULL_REQUEST_TEMPLATE.md" ".github\" >nul 2>&1
)

if not exist ".github\CONTRIBUTING.md" (
    copy "template\.github\CONTRIBUTING.md" ".github\" >nul 2>&1
)

if not exist ".github\SECURITY.md" (
    copy "template\.github\SECURITY.md" ".github\" >nul 2>&1
)

call :print_success "GitHub templates copied successfully"
goto :eof

:: Function to setup VS Code configuration
:setup_vscode_config
call :print_status "Setting up VS Code configuration..."

if not exist ".vscode" mkdir ".vscode"

if not exist ".vscode\settings.json" (
    (
        echo {
        echo     "github.copilot.enable": {
        echo         "*": true,
        echo         "yaml": true,
        echo         "plaintext": true,
        echo         "markdown": true
        echo     },
        echo     "files.associations": {
        echo         "*.copilot-prompt": "markdown"
        echo     },
        echo     "workbench.colorCustomizations": {
        echo         "activityBar.background": "#1e40af",
        echo         "activityBar.foreground": "#ffffff"
        echo     }
        echo }
    ) > ".vscode\settings.json"
    call :print_success "VS Code settings created"
) else (
    call :print_warning "VS Code settings already exist - skipping"
)
goto :eof

:: Function to perform full setup
:full_setup
call :print_status "Performing full setup..."

call :copy_prompts
call :copy_mcp_servers
call :copy_toolkits
call :copy_modes
call :copy_documentation
call :copy_github_templates
call :setup_vscode_config

call :print_success "Full setup completed!"
goto :eof

:: Function to perform custom setup
:custom_setup
echo.
echo 🎨 Custom Component Selection:
echo.

set /p COPY_PROMPTS="Copy AI prompts? (Y/n): "
set /p COPY_MCP="Copy MCP servers? (Y/n): "
set /p COPY_TOOLKITS="Copy toolkits? (Y/n): "
set /p COPY_MODES="Copy modes? (Y/n): "
set /p COPY_DOCS="Copy documentation? (Y/n): "
set /p COPY_GITHUB="Copy GitHub templates? (Y/n): "
set /p SETUP_VSCODE="Setup VS Code config? (Y/n): "

echo.

if /i not "!COPY_PROMPTS!"=="n" call :copy_prompts
if /i not "!COPY_MCP!"=="n" call :copy_mcp_servers
if /i not "!COPY_TOOLKITS!"=="n" call :copy_toolkits
if /i not "!COPY_MODES!"=="n" call :copy_modes
if /i not "!COPY_DOCS!"=="n" call :copy_documentation
if /i not "!COPY_GITHUB!"=="n" call :copy_github_templates
if /i not "!SETUP_VSCODE!"=="n" call :setup_vscode_config

call :print_success "Custom setup completed!"
goto :eof

:: Function to show next steps
:show_next_steps
echo.
echo 🎉 Setup Complete! Here's what to do next:
echo.
echo 📝 Quick Start:
echo    1. Open VS Code in this directory: code .
echo    2. Install GitHub Copilot extension if not already installed
echo    3. Review the documentation in the docs\ folder
echo    4. Try using an AI prompt from .github\copilot\prompts\
echo.
echo 📚 Key Resources:
echo    • docs\ARCHITECT_GUIDE.md - Complete architecture guide
echo    • docs\DEVELOPER_GUIDE.md - Developer getting started guide
echo    • docs\COMPONENT_REFERENCE.md - All available components
echo    • docs\QUICK_START.md - Rapid setup and usage guide
echo.
echo 🔧 MCP Servers:
if exist ".github\copilot\mcp-servers" (
    echo    • Azure Integration Server: .github\copilot\mcp-servers\azure-integration\
    echo    • GitHub Integration Server: .github\copilot\mcp-servers\github-integration\
    echo    • Architecture Intelligence: .github\copilot\mcp-servers\architecture-intelligence\
    echo    • See docs\MCP_SETUP.md for configuration instructions
) else (
    echo    • MCP servers not installed - run setup again with option 3 or 1
)
echo.
echo 🚀 Ready to accelerate your architecture development!
echo.
goto :eof

:: Main setup function
:main
call :show_welcome
call :check_prerequisites

:: Check if we're in a template directory
if not exist "template" (
    call :print_error "Template directory not found. Please run this script from the template root directory."
    pause
    exit /b 1
)

call :show_setup_options

if "%SETUP_OPTION%"=="1" (
    call :full_setup
) else if "%SETUP_OPTION%"=="2" (
    call :copy_prompts
) else if "%SETUP_OPTION%"=="3" (
    call :copy_mcp_servers
) else if "%SETUP_OPTION%"=="4" (
    call :copy_toolkits
) else if "%SETUP_OPTION%"=="5" (
    call :copy_modes
) else if "%SETUP_OPTION%"=="6" (
    call :copy_documentation
) else if "%SETUP_OPTION%"=="7" (
    call :custom_setup
) else (
    call :print_error "Invalid option selected"
    pause
    exit /b 1
)

call :show_next_steps
pause
goto :eof

:: Run main function
call :main
