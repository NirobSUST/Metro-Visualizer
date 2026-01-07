# 🚇 Metro Visualizer (Understanding Metro Bundler)

This project is a **learning-focused React Native (Expo) app** created to **visually and conceptually understand how Metro Bundler works**.

The goal of this app is **not** to build features, but to clearly demonstrate:
- **when Metro is involved**
- **what Metro actually does**
- and **when Metro is NOT involved**

---

## 🧠 What is Metro Bundler?

**Metro** is the JavaScript bundler used by **React Native and Expo**.

In simple terms, Metro:
1. Finds all files your app needs
2. Converts your code into device-friendly JavaScript
3. Packs everything into a bundle
4. Sends that bundle to the running app

This process happens **every time you change and save source files**.

---

## 🔄 Metro’s Three Core Stages

Metro always works in the following pipeline:

```
Resolution → Transformation → Serialization
```

You can think of it as:

> **Find → Convert → Pack**

This project is designed to **make each stage understandable**.

---

## 🧩 1️⃣ Resolution (Finding files)

### When does Resolution happen?
Resolution happens when:
- You run `npx expo start`
- You save any source file
- You add, remove, or change an `import`

### What Metro does in Resolution
Metro starts from the **entry screen**:

```
app/(tabs)/index.tsx
```

From there, it looks at all imports:

```ts
import { greet } from "../../src/greet";
import { colors } from "../../src/theme";
import { Image, Text, View } from "react-native";
```

Metro asks:
- Where is `src/greet.ts`?
- Where is `src/theme.ts`?
- Where is `react-native`?
- Where is `assets/icon.png`?

It then builds a **dependency graph**:

```
index.tsx
 ├── src/greet.ts
 ├── src/theme.ts
 ├── assets/icon.png
 ├── react-native
 └── expo runtime
```

📌 This file-finding process is called **Resolution**.

If a file path is wrong, Metro fails at this stage.

---

## 🔄 2️⃣ Transformation (Converting code)

After Resolution succeeds, Metro has all files — but devices **cannot run them yet**.

Your app uses:
- TypeScript (`name: string`)
- JSX (`<Text>Hello</Text>`)
- modern JavaScript syntax

### What Metro transforms

#### Example: `src/greet.ts`
```ts
export function greet(name: string, count: number) {
  return `Hello ${name}!`;
}
```

Metro:
- removes TypeScript types
- converts modern syntax
- outputs plain JavaScript

#### Example: JSX in `index.tsx`
```tsx
<Text style={styles.title}>Metro Visualizer</Text>
```

Metro converts JSX into JavaScript function calls that React Native understands.

📌 Converting TS/JSX → plain JS is called **Transformation**.

Only **changed files** are transformed, which is why updates are fast.

---

## 📦 3️⃣ Serialization (Bundling / Packing)

After Transformation, Metro:
- has converted JavaScript code
- knows the correct file order
- has resolved assets

### What Serialization does
Metro **packs everything into one JavaScript bundle**:

```
index.tsx (JS)
+ greet.ts (JS)
+ theme.ts (JS)
+ React Native runtime
+ Expo runtime
```

This single bundle is sent to the running app.

📌 Combining everything into one output file is called **Serialization**.

When you see `BUNDLE` in the terminal, serialization is happening.

---

## 🧪 Real example from this app

### Editing `src/greet.ts`

```ts
return `🚀 Metro updated this instantly`;
```

What happens internally:

1️⃣ **Resolution**
- Metro confirms `greet.ts` is still imported

2️⃣ **Transformation**
- Metro converts updated TypeScript to JavaScript

3️⃣ **Serialization**
- Metro rebuilds the bundle
- Sends it to Expo Go

📱 Result: The text updates instantly on your phone.

---

## 🎨 Editing `src/theme.ts`

Changing colors:

```ts
primary: "purple",
```

Triggers the same pipeline:
- Resolution
- Transformation
- Serialization

The UI updates immediately.

---

## 🖼 Replacing `assets/icon.png`

Replacing the image file triggers:
- Resolution (asset path)
- Serialization (new asset bundle)

This shows that **Metro bundles assets**, not just JavaScript.

---

## ❌ What Metro does NOT handle

### Buttons, counter, toggle, reset

User interactions like:

```ts
setCount(c => c + 1);
```

do **NOT** involve Metro.

Why?
- No file changed
- No code was saved
- No rebundling needed

These actions run **inside the already loaded bundle**.

---

## 🧠 Important distinction

| Action | Resolution | Transformation | Serialization |
|------|------------|----------------|---------------|
| Edit `greet.ts` | ✅ | ✅ | ✅ |
| Edit `theme.ts` | ✅ | ✅ | ✅ |
| Replace image | ✅ | ❌ | ✅ |
| Press buttons | ❌ | ❌ | ❌ |
| Update state | ❌ | ❌ | ❌ |

> **Metro reacts to source code changes, not user actions.**

---

## ▶️ How to run the project

```bash
npm install
npx expo start
```

- Scan the QR code using **Expo Go**
- Keep the app running
- Edit files and watch instant updates

---

## 🎯 Purpose of this project

This project exists to:
- clearly understand Metro’s internal pipeline
- visually see fast refresh in action
- separate Metro’s role from React state behavior

---

## ✅ Final takeaway

> **Metro resolves files, transforms code, and serializes bundles only when source files change — not when users interact with the app.**

Happy learning 🚀
