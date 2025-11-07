# 💬 Real-Time Chat Application

<div align="center">

![Chat App Banner](https://img.shields.io/badge/Real--Time-Chat-blue?style=for-the-badge&logo=chat&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js&logoColor=white)
![Ably](https://img.shields.io/badge/Ably-Realtime-orange?style=for-the-badge&logo=ably&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**A beautiful, modern real-time chat application built with Next.js and Ably**

[Live Demo](https://your-app-url.vercel.app) · [Report Bug](https://github.com/yourusername/ably-chat-app/issues) · [Request Feature](https://github.com/yourusername/ably-chat-app/issues)

</div>

---

## ✨ Features

<table>
  <tr>
    <td align="center">⚡</td>
    <td><strong>Real-Time Messaging</strong><br/>Messages appear instantly across all connected users</td>
  </tr>
  <tr>
    <td align="center">🎨</td>
    <td><strong>Beautiful UI</strong><br/>Modern gradient design with smooth animations</td>
  </tr>
  <tr>
    <td align="center">👥</td>
    <td><strong>Multi-User Support</strong><br/>Connect unlimited users simultaneously</td>
  </tr>
  <tr>
    <td align="center">📱</td>
    <td><strong>Responsive Design</strong><br/>Works perfectly on desktop, tablet, and mobile</td>
  </tr>
  <tr>
    <td align="center">🔔</td>
    <td><strong>Join Notifications</strong><br/>System messages when users join the chat</td>
  </tr>
  <tr>
    <td align="center">⌨️</td>
    <td><strong>Keyboard Shortcuts</strong><br/>Press Enter to send messages quickly</td>
  </tr>
  <tr>
    <td align="center">🕐</td>
    <td><strong>Message Timestamps</strong><br/>Every message shows when it was sent</td>
  </tr>
  <tr>
    <td align="center">🔄</td>
    <td><strong>Auto-Scroll</strong><br/>Automatically scrolls to newest messages</td>
  </tr>
</table>

---

## 🚀 Demo

<div align="center">

### 🎥 See It In Action

![Chat Demo](https://via.placeholder.com/800x450/6366f1/ffffff?text=Chat+App+Demo)

*Multiple users chatting in real-time with beautiful message bubbles*

</div>

---

## 🛠️ Tech Stack

<table>
  <tr>
    <td align="center" width="96">
      <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/nextjs/nextjs-original.svg" width="48" height="48" alt="Next.js" />
      <br>Next.js
    </td>
    <td align="center" width="96">
      <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg" width="48" height="48" alt="React" />
      <br>React
    </td>
    <td align="center" width="96">
      <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg" width="48" height="48" alt="TypeScript" />
      <br>TypeScript
    </td>
    <td align="center" width="96">
      <img src="https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg" width="48" height="48" alt="Tailwind" />
      <br>Tailwind
    </td>
    <td align="center" width="96">
      <img src="https://avatars.githubusercontent.com/u/5487950?s=200&v=4" width="48" height="48" alt="Ably" />
      <br>Ably
    </td>
    <td align="center" width="96">
      <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/vercel/vercel-original.svg" width="48" height="48" alt="Vercel" />
      <br>Vercel
    </td>
  </tr>
</table>

### Core Technologies

- **[Next.js 16](https://nextjs.org/)** - React framework with App Router
- **[React 19](https://react.dev/)** - UI library with hooks
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Ably](https://ably.com/)** - Real-time messaging infrastructure
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Vercel](https://vercel.com/)** - Deployment and hosting

---

## 📦 Installation

### Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** package manager
- **Git** - [Download](https://git-scm.com/)

### Quick Start

```bash
# 1️⃣ Clone the repository
git clone https://github.com/yourusername/ably-chat-app.git

# 2️⃣ Navigate to project directory
cd ably-chat-app

# 3️⃣ Install dependencies
npm install
# or
yarn install

# 4️⃣ Set up environment variables (see below)
cp .env.example .env.local

# 5️⃣ Run the development server
npm run dev
# or
yarn dev

# 6️⃣ Open your browser
# Navigate to http://localhost:3000
```

---

## 🔐 Environment Setup

### Get Your Ably API Key

1. Sign up for a free account at [Ably](https://ably.com/sign-up)
2. Create a new app or use the default one
3. Navigate to the **API Keys** section
4. Copy your API key (format: `xxxxxx.xxxxxx:xxxxxxxxxx`)

### Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_ABLY_API_KEY=your_ably_api_key_here
```

> ⚠️ **Important:** Never commit your `.env.local` file to version control!

---

## 🎯 Usage

### Starting a Chat

1. **Enter Your Name**
   - Type your desired username in the input field
   - Press Enter or click "Join Chat Room"

2. **Send Messages**
   - Type your message in the bottom input field
   - Press Enter or click "Send"

3. **Test with Multiple Users**
   - Open the app in multiple browser tabs
   - Use different usernames
   - Watch messages appear in real-time! ✨

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Enter` | Send message / Join chat |
| `Esc` | Clear input field |

---

## 📁 Project Structure

```
ably-chat-app/
│
├── app/
│   ├── api/
│   │   └── ably-token/
│   │       └── route.ts          # Ably authentication endpoint
│   ├── page.tsx                   # Main chat interface
│   ├── layout.tsx                 # Root layout
│   └── globals.css                # Global styles
│
├── public/                        # Static assets
│
├── .env.local                     # Environment variables (not committed)
├── .gitignore                     # Git ignore rules
├── next.config.js                 # Next.js configuration
├── package.json                   # Dependencies
├── tailwind.config.ts             # Tailwind configuration
├── tsconfig.json                  # TypeScript configuration
└── README.md                      # You are here!
```

---

## 🎨 Color Palette

<table>
  <tr>
    <td align="center" bgcolor="#6366f1" width="100" height="60">
      <strong style="color: white;">#6366f1</strong><br/>
      <span style="color: white;">Primary Blue</span>
    </td>
    <td align="center" bgcolor="#8b5cf6" width="100" height="60">
      <strong style="color: white;">#8b5cf6</strong><br/>
      <span style="color: white;">Purple</span>
    </td>
    <td align="center" bgcolor="#f3f4f6" width="100" height="60">
      <strong>#f3f4f6</strong><br/>
      <span>Light Gray</span>
    </td>
    <td align="center" bgcolor="#1f2937" width="100" height="60">
      <strong style="color: white;">#1f2937</strong><br/>
      <span style="color: white;">Dark Gray</span>
    </td>
  </tr>
</table>

---

## 🚢 Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/ably-chat-app)

#### Manual Deployment Steps:

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [Vercel](https://vercel.com/new)
   - Import your GitHub repository
   - Configure project settings

3. **Add Environment Variables**
   - In Vercel dashboard, go to Settings → Environment Variables
   - Add: `NEXT_PUBLIC_ABLY_API_KEY` with your API key
   - Select all environments: Production, Preview, Development

4. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Your app is live! 🎉

---

## 🧪 Testing

### Test Real-Time Functionality

1. **Open Multiple Tabs**
   ```
   Tab 1: http://localhost:3000
   Tab 2: http://localhost:3000 (Incognito)
   Tab 3: http://localhost:3000 (Different browser)
   ```

2. **Join with Different Usernames**
   - Alice in Tab 1
   - Bob in Tab 2
   - Charlie in Tab 3

3. **Send Messages**
   - Type and send from any tab
   - Verify messages appear in all tabs instantly

4. **Check Timestamps**
   - Ensure each message shows the correct time

---

## 🐛 Troubleshooting

### Common Issues and Solutions

#### ❌ "Cannot find module 'ably'"
```bash
npm install ably
```

#### ❌ "Connection failed" or "401 Unauthorized"
- Check that your `.env.local` file exists
- Verify your Ably API key is correct
- Restart the development server

#### ❌ "Build failed on Vercel"
- Ensure environment variables are set in Vercel
- Check that all dependencies are in `package.json`
- Review build logs for specific errors

#### ❌ Messages not appearing in real-time
- Check browser console for errors
- Verify your internet connection
- Ensure Ably API key is valid

---

## 🤝 Contributing

Contributions are what make the open source community amazing! Any contributions you make are **greatly appreciated**.

1. **Fork the Project**
2. **Create your Feature Branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit your Changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the Branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

---

## 🗺️ Roadmap

- [x] Basic real-time messaging
- [x] User join notifications
- [x] Message timestamps
- [x] Responsive design
- [ ] User avatars
- [ ] Typing indicators
- [ ] Message reactions (👍 ❤️ 😂)
- [ ] Private messaging
- [ ] Message history persistence
- [ ] File sharing
- [ ] Voice messages
- [ ] Dark mode
- [ ] Multiple chat rooms
- [ ] User authentication

See the [open issues](https://github.com/yourusername/ably-chat-app/issues) for a full list of proposed features.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 👤 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

Special thanks to:

- [Ably](https://ably.com/) for their excellent real-time infrastructure
- [Next.js](https://nextjs.org/) for the amazing React framework
- [Vercel](https://vercel.com/) for seamless deployment
- [Tailwind CSS](https://tailwindcss.com/) for beautiful styling utilities
- The open source community for inspiration

---

## 📊 Stats

![GitHub stars](https://img.shields.io/github/stars/yourusername/ably-chat-app?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/ably-chat-app?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/yourusername/ably-chat-app?style=social)

---

<div align="center">

### ⭐ Star this repo if you found it helpful!

Made with ❤️ by [Your Name](https://github.com/yourusername)

**[⬆ Back to Top](#-real-time-chat-application)**

</div>
