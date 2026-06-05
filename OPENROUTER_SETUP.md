# 🚀 OpenRouter AI Setup Guide

## ✅ **Quick Setup (2 Minutes)**

### **Step 1: Get OpenRouter API Key**

1. Go to: **https://openrouter.ai/keys**
2. Sign in (or create account)
3. Click **"Create Key"**
4. Copy your API key

### **Step 2: Add Key to .env File**

1. Open the **`.env`** file in your project root folder
2. Find this line:
   ```
   VITE_OPENROUTER_API_KEY=
   ```
3. Paste your API key after the `=`:
   ```
   VITE_OPENROUTER_API_KEY=sk-or-v1-1234567890abcdef...
   ```
4. Save the file

### **Step 3: Restart the Server**

1. Stop the dev server (Ctrl+C)
2. Start it again:
   ```bash
   npm run dev
   ```
3. Open the app and go to **AI Assistant**
4. Start chatting! ✅

---

## 📁 **File Structure**

```
your-project/
├── .env                          ← Paste your API key here
├── .env.example                  ← Template file (don't edit)
├── src/
│   └── utils/
│       └── openrouterConfig.ts   ← Configuration (don't edit)
```

---

## 🔑 **What is OpenRouter?**

OpenRouter is a unified API that gives you access to multiple AI models:
- ✅ **Claude 3.5 Sonnet** (Anthropic) - Best overall
- ✅ **GPT-4 Turbo** (OpenAI) - Very capable
- ✅ **GPT-3.5 Turbo** (OpenAI) - Fast & affordable
- ✅ **Gemini Pro** (Google) - Google's AI
- ✅ **Llama 3** (Meta) - Open source
- ✅ **Claude 3 Haiku** (Anthropic) - Fast

**One API key = Access to all models!**

---

## 💰 **Pricing**

### **Free Credits**
- New users get **$1-5 free credits**
- Enough for ~100-500 messages

### **Paid Usage**
- **Pay-as-you-go** (no subscription)
- Prices vary by model:
  - GPT-3.5 Turbo: ~$0.0005 per message
  - Claude 3.5 Sonnet: ~$0.003 per message
  - GPT-4 Turbo: ~$0.01 per message

### **Estimated Costs**
- **Light use** (10 messages/day): $0.01-0.05/day
- **Medium use** (50 messages/day): $0.05-0.25/day
- **Heavy use** (200 messages/day): $0.20-1.00/day

**Very affordable for personal use!**

---

## 🎯 **Available Models**

The app comes with 6 pre-configured models:

1. **Claude 3.5 Sonnet** (Default)
   - Best overall quality
   - Great for mental wellness advice
   - Recommended ⭐

2. **GPT-4 Turbo**
   - OpenAI's best model
   - Very intelligent
   - Good alternative

3. **GPT-3.5 Turbo**
   - Fast and cheap
   - Good for quick questions
   - Budget-friendly

4. **Gemini Pro**
   - Google's AI model
   - Via OpenRouter
   - No direct key needed!

5. **Llama 3 70B**
   - Open source
   - Very capable
   - Free-tier friendly

6. **Claude 3 Haiku**
   - Fastest Claude model
   - Good quality
   - Very affordable

**You can switch models anytime in the app!**

---

## 🛠️ **How to Change Models**

1. Click the **Settings** icon (⚙️) in AI Assistant
2. Select your preferred model from dropdown
3. Start chatting with the new model

---

## ❓ **Troubleshooting**

### **"API Key Not Configured"**

**Cause**: API key not in .env file or dev server not restarted

**Fix**:
1. Check `.env` file has your key
2. Make sure key starts with `sk-or-v1-`
3. Restart dev server: `npm run dev`

### **"Invalid API key"**

**Cause**: Wrong API key or typo

**Fix**:
1. Go to https://openrouter.ai/keys
2. Check your key is active
3. Copy the full key
4. Paste in `.env` file
5. Restart server

### **"Insufficient credits"**

**Cause**: Out of free credits

**Fix**:
1. Go to https://openrouter.ai/credits
2. Add credits (minimum $5)
3. Try again

### **"Rate limit exceeded"**

**Cause**: Too many requests too fast

**Fix**:
1. Wait 1 minute
2. Try again
3. If persists, check your OpenRouter dashboard

---

## 📝 **.env File Format**

Your `.env` file should look like this:

```env
# OpenRouter API Configuration
VITE_OPENROUTER_API_KEY=sk-or-v1-1234567890abcdef...

# Optional
VITE_APP_NAME=Distress Toolkit
VITE_APP_URL=http://localhost:5173
```

**Important**:
- No quotes around the value
- No spaces before/after =
- Paste the full key
- Save the file

---

## 🔒 **Security**

### **Is it safe?**
✅ **YES** - Your API key is only in the `.env` file on your computer

### **Best Practices**:
1. ✅ Never commit `.env` to Git (already in `.gitignore`)
2. ✅ Never share your API key publicly
3. ✅ Regenerate key if accidentally exposed
4. ✅ Set spending limits on OpenRouter dashboard

### **.gitignore**
The `.env` file is already excluded from Git, so your API key won't be uploaded to GitHub.

---

## 🎯 **Quick Reference**

### **Get API Key**
https://openrouter.ai/keys

### **Check Usage/Credits**
https://openrouter.ai/activity

### **Add Credits**
https://openrouter.ai/credits

### **Documentation**
https://openrouter.ai/docs

---

## ✅ **Checklist**

Before starting:
- [ ] Created OpenRouter account
- [ ] Generated API key
- [ ] Opened `.env` file
- [ ] Pasted API key after `VITE_OPENROUTER_API_KEY=`
- [ ] Saved `.env` file
- [ ] Restarted dev server (`npm run dev`)
- [ ] Opened AI Assistant
- [ ] Tested with "Hello" message

---

## 🎊 **You're Done!**

If you followed all steps:
1. ✅ API key is in `.env` file
2. ✅ Server is restarted
3. ✅ AI Assistant should work perfectly!

**Just open AI Assistant and start chatting!**

---

## 🆘 **Need Help?**

1. Check the `.env` file format
2. Make sure server is restarted
3. Try a different model
4. Check OpenRouter dashboard for errors
5. Verify you have credits

---

## 💡 **Tips**

1. **Start with Claude 3.5 Sonnet** - Best overall model
2. **Use GPT-3.5 for quick questions** - Cheapest option
3. **Set spending limits** - Avoid unexpected charges
4. **Monitor usage** - Check dashboard regularly
5. **Try different models** - See what works best

---

**Enjoy your AI-powered mental wellness assistant!** 🤖💜

---

**Last Updated**: January 2026  
**Status**: ✅ Production Ready  
**Setup Time**: 2 minutes  
**Cost**: ~$0.01-0.05 per day
