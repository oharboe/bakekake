# Run Cake Run

**Sharing economy meets social media blogging for home bakers**

*Originally designed by Eva (age 14) on November 25, 2019*

---

## The Vision

Run Cake Run connects home bakers with people who need cakes. Think Uber, but for birthday cakes, brownies, and meringues. Bakers showcase their skills, cake-seekers find the perfect cake nearby, and everyone shares tips and recipes along the way.

## How the App Works

### For Bakers ("Bake" mode)
1. **Create your profile** with name, contact details, and photo
2. **List your specialties** - Oreo cake, brownies, apple pie, meringues, and more
3. **Share baking tips** with the community
4. **Receive orders** via in-app messaging with delivery details
5. **Build your reputation** through your baker profile

### For Cake Seekers ("Cake" mode)
1. **Browse available bakers** and their cake offerings
2. **Search by cake type** - find exactly what you need
3. **Post a cake request** - "I need a birthday cake for Saturday!"
4. **Message bakers directly** - discuss details, timing, delivery
5. **Find bakers on the map** - see who's nearby

### Social Features
- **Friends** - add bakers and seekers you trust
- **Messaging** - coordinate orders and share feedback
- **Map** - discover bakers in your neighborhood
- **Shop** - buy baking supplies (cake boxes, glasses, barrels)

## Business Case

### Market Opportunity
- Home baking is a global cultural phenomenon (Cake Boss, MasterChef Jr, Hele Landet Baker)
- The sharing economy is proven (Airbnb, Uber) but hasn't reached home baking
- Social media blogging drives discovery and trust
- Growing demand for custom, homemade cakes over mass-produced alternatives

### Revenue Model
1. **In-app shop** - sell baking supplies and packaging (cake boxes, disposable glasses)
2. **Promoted listings** - bakers pay to feature their cakes
3. **Advertising channel** - brands promote baking products to an engaged audience
4. **Premium features** - advanced analytics, priority placement

### Go-to-Market Strategy

**Phase 1: Family & Friends (NOW)**
- Deploy as a PWA for immediate family use
- Test all core flows: listing, searching, messaging, ordering
- Gather feedback on UX and feature priorities

**Phase 2: Local Community**
- Share with local baking groups and communities
- Partner with baking supply shops for cross-promotion
- Feature on local social media (Instagram, Facebook groups)

**Phase 3: Regional Launch**
- PR campaign tied to baking culture (TV shows, blogs)
- Influencer partnerships with home bakers
- Local newspaper and blog features

**Phase 4: Scale**
- App store listings (iOS + Android via PWA)
- City-by-city expansion
- Professional baker onboarding
- Integration with delivery services

## Installation

### Quick Start (No Install Needed)
```bash
# Just serve the files - works on Mac and Linux
bazelisk run //:serve
```
Open the URL on your phone and tap **"Add to Home Screen"** - it becomes an app!

### Using Bazel

Requires [Bazelisk](https://github.com/bazelbuild/bazelisk) (automatically manages Bazel versions).

```bash
# Install bazelisk (one time)
# Mac:
brew install bazelisk
# Linux:
npm install -g @bazel/bazelisk
# Or download from https://github.com/bazelbuild/bazelisk/releases

# Run the dev server
bazelisk run //:serve

# Package for deployment
bazelisk build //:install

# Extract the package
tar xf bazel-bin/install.tar -C /tmp/bakekake
```

### Install on Phone (Android)
1. Open `http://<your-computer-ip>:8080` in Chrome
2. Chrome will show "Add to Home Screen" banner
3. Tap it - the app icon appears on your home screen
4. Open it - runs fullscreen like a native app!

### Install on Phone (iPhone)
1. Open `http://<your-computer-ip>:8080` in Safari
2. Tap the Share button (square with arrow)
3. Tap "Add to Home Screen"
4. The app appears on your home screen

### Deploy Online (Free)
```bash
# Option 1: GitHub Pages
git init && git add . && git commit -m "Run Cake Run"
# Push to GitHub, enable Pages in repo settings

# Option 2: Netlify Drop
# Drag the project folder to https://app.netlify.com/drop

# Option 3: Vercel
npx vercel
```

## Family Users

The app comes with three pre-loaded users:
- **Eva** 👩‍🍳 - The original designer and master baker
- **Marielle** 👩 - Cake seeker and brownie expert
- **Øyvind** 👨 - Apple cake specialist

Just tap your name to log in. No passwords needed!

## Tech Stack

- **Vanilla HTML/CSS/JS** - zero dependencies
- **PWA** - installable, works offline
- **Bazel** - reproducible builds on Mac and Linux
- **No backend** - all data is local (mock/localStorage)

---

*"Why this is a great idea: cake bake is in the pop culture zeitgeist. Cake Boss, MasterChef Jr, Hele Landet Baker. It's a reklamekanal and blog/social media platform rolled into one."* — Eva's pitch, 2019
