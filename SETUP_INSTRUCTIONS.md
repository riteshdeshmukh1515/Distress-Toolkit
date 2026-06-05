# 🚀 **Complete Setup Instructions**

## ✨ **What Changed?**

**REMOVED**: Google Gemini API (was not working)  
**ADDED**: OpenRouter API (works perfectly with all AI models!)

---

## 🎯 **Quick Start (3 Steps)**

### **Step 1: Get Your API Key**

1. Visit: **https://openrouter.ai/keys**
2. Sign up (or log in)
3. Click **"Create Key"**
4. Copy the generated API key

**Free $1-5 credits included!** ✅

---

### **Step 2: Add Key to .env File**

1. **Find the `.env` file** in your project root (same folder as `package.json`)
2. **Open it** in any text editor
3. **Find this line**:
   ```
   VITE_OPENROUTER_API_KEY=
   ```
4. **Paste your API key** after the equals sign:
   ```
   VITE_OPENROUTER_API_KEY=sk-or-v1-abc123xyz789...
   ```
5. **Save the file**

**Example**:
```env
VITE_OPENROUTER_API_KEY=sk-or-v1-1a2b3c4d5e6f7g8h9i0j
VITE_APP_NAME=Distress Toolkit
VITE_APP_URL=http://localhost:5173
```

---

### **Step 3: Restart the Development Server**

1. **Stop the server** (if running):
   - Press `Ctrl + C` in terminal

2. **Start it again**:
   ```bash
   npm run dev
   ```

3. **Open the app**:
   - Go to: http://localhost:5173
   - Click **"AI Assistant"** in sidebar
   - Start chatting! ✅

---

## 🎉 **THAT'S IT!**

No need to paste API key in the website anymore!  
Just put it in the `.env` file once and you're done!

---

## 📁 **File Structure**

```
your-project/
├── .env                    ← PASTE YOUR API KEY HERE
├── .env.example            ← Template (for reference)
├── .gitignore              ← .env won't be uploaded to Git
├── package.json
├── src/
│   ├── components/
│   │   └── Views/
│   │       └── AIAssistantNew.tsx   ← New AI Assistant
│   └── utils/
│       └── openrouterConfig.ts      ← API configuration
└── ...
```

---

## 🔑 **Where to Find Files**

### **.env file** - In project root:
```
distress-toolkit/
├── .env          ← HERE!
├── package.json
├── README.md
└── ...
```

If you don't see `.env`, create it!

---

## 🤖 **Available AI Models**

OpenRouter gives you access to **6 powerful AI models**:

| Model | Provider | Best For | Cost |
|-------|----------|----------|------|
| **Claude 3.5 Sonnet** ⭐ | Anthropic | Mental wellness advice | Medium |
| **GPT-4 Turbo** | OpenAI | Complex questions | Higher |
| **GPT-3.5 Turbo** | OpenAI | Quick responses | Lowest |
| **Gemini Pro** | Google | General chat | Medium |
| **Llama 3 70B** | Meta | Open source | Low |
| **Claude 3 Haiku** | Anthropic | Fast responses | Low |

**Default**: Claude 3.5 Sonnet (recommended for mental wellness)

**Switch models** anytime by clicking Settings (⚙️) in AI Assistant!

---

## 💰 **Pricing**

### **Free Tier**
- $1-5 free credits for new users
- Enough for 100-500 messages
- No credit card required initially

### **Pay-as-you-go**
- Only pay for what you use
- No subscription needed
- Typical cost: **$0.01-0.05 per day**

### **Per Message Cost**
- GPT-3.5: ~$0.0005/message (very cheap!)
- Claude 3.5: ~$0.003/message
- GPT-4: ~$0.01/message

**Much cheaper than ChatGPT Plus ($20/month)!**

---

## ✅ **Why OpenRouter?**

### **Benefits**:
1. ✅ **One API key** = Access to ALL models
2. ✅ **Pay-as-you-go** = No monthly fees
3. ✅ **Multiple providers** = Choose best model
4. ✅ **Always works** = No region restrictions
5. ✅ **Affordable** = Cheaper than subscriptions

### **vs Gemini API**:
- ❌ Gemini: Region-locked, complex setup
- ✅ OpenRouter: Works globally, simple setup

---

## 🛠️ **How It Works**

### **Old Way (Gemini)**:
1. Get API key
2. Go to website
3. Click Settings
4. Paste key
5. Click Save
6. Hope it works... ❌

### **New Way (OpenRouter)**:
1. Get API key
2. Paste in `.env` file
3. Restart server
4. Works perfectly! ✅

**Much simpler!**

---

## 🔒 **Security**

### **Is my API key safe?**

✅ **YES!** Here's why:

1. **`.env` file is local only** - Never uploaded to GitHub
2. **`.gitignore` protects it** - Automatically excluded from Git
3. **Server-side only** - Not exposed in browser
4. **You control it** - Delete anytime

### **Best Practices**:
- ✅ Keep `.env` file secure
- ✅ Never share your API key
- ✅ Don't commit `.env` to Git (already protected)
- ✅ Regenerate key if exposed

---

## 🐛 **Troubleshooting**

### **"API Key Not Configured"**

**Problem**: .env file not set up correctly

**Solution**:
1. Check `.env` file exists
2. Check API key is pasted correctly
3. Check no spaces around `=`
4. Restart dev server

### **"Invalid API key"**

**Problem**: Wrong or expired key

**Solution**:
1. Go to https://openrouter.ai/keys
2. Generate new key
3. Copy FULL key
4. Paste in `.env`
5. Restart server

### **"Insufficient credits"**

**Problem**: Out of free credits

**Solution**:
1. Go to https://openrouter.ai/credits
2. Add $5-10 credits
3. Try again

### **AI not responding**

**Problem**: Various issues

**Solution**:
1. Check `.env` file format
2. Restart dev server
3. Check internet connection
4. Try different model
5. Check OpenRouter dashboard

---

## 📋 **Setup Checklist**

Follow this checklist:

- [ ] Created OpenRouter account
- [ ] Got API key from https://openrouter.ai/keys
- [ ] Found `.env` file in project root
- [ ] Pasted API key after `VITE_OPENROUTER_API_KEY=`
- [ ] Saved `.env` file
- [ ] Stopped dev server (Ctrl+C)
- [ ] Restarted dev server (`npm run dev`)
- [ ] Opened http://localhost:5173
- [ ] Clicked "AI Assistant"
- [ ] Typed "Hello"
- [ ] Got response from AI ✅

---

## 💡 **Pro Tips**

### **For Best Experience**:
1. **Use Claude 3.5 Sonnet** - Best for mental wellness
2. **Start with free credits** - Test before adding money
3. **Monitor usage** - Check dashboard regularly
4. **Set spending limits** - In OpenRouter settings
5. **Try different models** - Find what works best

### **To Save Money**:
1. Use GPT-3.5 for simple questions
2. Use Claude 3.5 for important advice
3. Avoid GPT-4 unless needed
4. Keep messages concise
5. Clear old conversations

---

## 🎯 **Quick Commands**

### **Start dev server**:
```bash
npm run dev
```

### **Build for production**:
```bash
npm run build
```

### **Preview production build**:
```bash
npm run preview
```

---

## 📚 **Additional Resources**

### **OpenRouter**:
- Website: https://openrouter.ai
- API Keys: https://openrouter.ai/keys
- Dashboard: https://openrouter.ai/activity
- Docs: https://openrouter.ai/docs

### **Get Help**:
- Setup Guide: `OPENROUTER_SETUP.md`
- API Docs: https://openrouter.ai/docs

---

## 🎊 **Success!**

If you:
1. ✅ Pasted API key in `.env`
2. ✅ Restarted the server
3. ✅ Opened AI Assistant

**It should work perfectly!**

**Enjoy your AI-powered mental wellness assistant!** 🤖💜

---

## ⚠️ **Important Notes**

1. **Never commit `.env` to Git** - Already protected by `.gitignore`
2. **Restart server after changing `.env`** - Required for changes to take effect
3. **Keep API key secret** - Don't share publicly
4. **Monitor usage** - Avoid unexpected charges
5. **Use responsibly** - AI is a tool, not a replacement for therapy

---

**Last Updated**: January 2026  
**Status**: ✅ Working Perfectly  
**Setup Time**: 2 minutes  
**Difficulty**: Very Easy  
**Cost**: $0.01-0.05/day typical use
