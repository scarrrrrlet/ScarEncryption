<h1 align="center">ScarEncryption - Text Encryption Tool</h1>

<p align="center">
  A sleek, modern, and secure client-side tool to encrypt and decrypt text using the AES-256 standard.
</p>

---

## About The Project

**ScarEncryption** provides a beautiful and powerful interface for encrypting and decrypting sensitive text directly in your browser. Built with React and modern web technologies, it ensures that your data remains completely private, as all operations are performed on the client-side. Nothing is ever sent to a server.

This project was redesigned with a modern tech stack to offer a fast, reliable, and visually stunning tool for anyone needing to quickly secure messages, notes, or any piece of text with a password.

---

## ✨ Features

- **AES-256 Encryption:** Utilizes the industry-standard **Advanced Encryption Standard (AES)** via CryptoJS for robust security.
- **Client-Side Operations:** All encryption and decryption processes happen locally in your browser. Your data and keys are never stored or transmitted.
- **Built for the job:**
  - Explicit Encrypt / Decrypt modes with side-by-side input and output
  - Monospace ciphertext, one-click copy, and "use as input" to check a round trip
  - Detects pasted ciphertext and offers to switch to Decrypt
  - Clear errors for a wrong passphrase or malformed ciphertext
  - Light and dark themes that follow your system setting
- **Easy to Use:** A straightforward interface—just type your text, enter a key, and click to encrypt or decrypt.
- **Zero Server Dependency:** Runs entirely in your browser with no backend required.

---

## 🚀 Live Demo

Check out the live version of the tool hosted on GitHub Pages:

**[ScarEncryption](https://scarrrrrlet.github.io/ScarEncryption/)**

---

## 🛠️ Tech Stack

This project is built with modern web technologies:

- **React 19:** For building the interactive user interface
- **Tailwind CSS:** For modern, utility-first styling
- **Lucide React:** For beautiful, consistent icons
- **CryptoJS:** A powerful library for handling the AES encryption and decryption logic
- **JavaScript (ES6+):** For application logic and interactivity

---

## ⚙️ Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- **Node.js** (version 14 or higher)
- **npm** or **yarn** package manager

### Installation

1.  **Clone the repository:**
```sh
    git clone https://github.com/scarrrrrlet/ScarEncryption.git
```

2.  **Navigate to the project directory:**
```sh
    cd ScarEncryption
```

3.  **Install dependencies:**
```sh
    npm install
```

4.  **Run the development server:**
```sh
    npm start
```
    
    The application will open automatically in your browser at `http://localhost:3000`

### Building for Production

To create an optimized production build:
```sh
npm run build
```

The build files will be generated in the `build/` directory.


---

## 🔒 Security Note

All encryption and decryption operations are performed entirely in your browser using client-side JavaScript. Your plaintext, encrypted data, and secret keys never leave your device. However, remember:

- Choose strong, unique secret keys
- This tool is for convenience, not for protecting highly sensitive data
- For maximum security, use established encryption software for critical data

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 🙏 Acknowledgments

- Original design and concept by Scarlet Witch
- Modernized with React and Tailwind CSS
- Icons by [Lucide](https://lucide.dev)
- Encryption by [CryptoJS](https://github.com/brix/crypto-js)

---

<p align="center">
  <br>
  Made with ❤️ by Scarlet Witch
</p>
