# AI Test Case Generator Studio

A local LLM-powered test case generator using Ollama, featuring a modern web interface for generating comprehensive test cases and test plans.

## Features

- 🤖 **Local LLM Integration**: Uses Ollama for privacy-focused AI test generation
- 🎨 **Modern UI**: Beautiful, responsive interface with dark/light theme support
- 📝 **Test Plan Generation**: Create comprehensive test plans with proper formatting
- 🧪 **Test Case Generation**: Generate detailed test cases from requirements
- 📊 **Export Functionality**: Export test plans and cases in various formats
- 🚀 **Easy Deployment**: Simple batch script for quick startup

## Tech Stack

### Frontend
- HTML5, CSS3, JavaScript
- Modern UI with glassmorphism effects
- Responsive design with theme switching

### Backend
- Python Flask
- Ollama integration
- RESTful API

## Getting Started

### Prerequisites
- Python 3.8+
- Ollama installed and running
- Node.js (for frontend development)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yogeshGondhali/AITesterBluePrint.git
cd AITesterBluePrint
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Start the application:
```bash
start_studio.bat
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000

## Project Structure

```
Project1- LocalTestCaseGenerator/
├── frontend/           # Frontend application
├── backend/           # Flask backend API
├── tools/             # Utility scripts
├── architecture/      # Documentation and SOPs
├── exports/           # Generated test plans/cases
└── start_studio.bat   # Deployment script
```

## Usage

1. **Generate Test Plan**: 
   - Enter your project requirements
   - Click "Generate Test Plan"
   - Review and export the generated plan

2. **Generate Test Cases**:
   - Provide feature descriptions
   - Select test types
   - Generate comprehensive test cases

## Documentation

See the `architecture/` folder for:
- API Handshake SOP
- Deployment SOP
- Test Case Generation SOP

## Author

**Yogesh G** - Master Test Plan Buddy!

## License

This project is for educational and personal use.

## Acknowledgments

- Built with Ollama for local LLM capabilities
- Inspired by modern testing methodologies
- Follows the B.L.A.S.T. protocol for development
