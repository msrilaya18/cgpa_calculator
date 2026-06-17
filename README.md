# V-Eligible | VIT CGPA & Placement Eligibility Calculator

V-Eligible is a premium, high-fidelity single-page web utility built for students at Vellore Institute of Technology (VIT) to calculate, plan, and analyze their cumulative academic performance alongside real-time campus placement eligibility.

## Live Application
🚀 Deployed Live on Vercel: *(Deployment link will go here)*  
📂 GitHub Repository: [https://github.com/msrilaya18/cgpa_calculator](https://github.com/msrilaya18/cgpa_calculator)

---

## 💡 Developer Info
*   **Name:** Srilaya M
*   **Email:** srilaya18@gmail.com
*   **Purpose:** Built for **Digital Heroes** Trial (Custom Software Developer task) | [digitalheroesco.com](https://digitalheroesco.com)

---

## 🌟 Features

### 1. Dual CGPA Calculation Modes
- **Detailed Semester Records**: Enter course-by-course details (credits and letter grades) across multiple semesters. Semesters and courses can be added or deleted dynamically.
- **Quick CGPA Entry**: Skip individual lists and enter your current CGPA and credits directly for instantaneous assessment.

### 2. Real-time Placement Eligibility Dashboard
Assess your eligibility across VIT's official recruitment tiers based on CGPA, branch, 10th & 12th percentages, active backlogs, and total backlog history:
-   👑 **Marquee Tiers** (CTC ₹20+ LPA)
-   💎 **Super Dream Tiers** (CTC ₹10 - ₹20 LPA)
-   ⭐ **Dream Tiers** (CTC ₹6 - ₹10 LPA)
-   💼 **Regular Tiers** (CTC < ₹6 LPA)

### 3. Dynamic Company Matcher
Contains a built-in search and filter module evaluating criteria against 12+ real-world companies that visit VIT annually (e.g., Google, Microsoft, Amazon, JP Morgan, Intel, TCS, Wipro, Cognizant). Check eligibility instantly with specific reason tags.

### 4. Custom Company Simulator
Evaluate your profile against any company by inputting its custom packages, CGPA benchmarks, active backlogs allowance, and secondary education requirements.

### 5. Target CGPA Solver
Input a desired future target CGPA along with remaining credits to see the exact average SGPA you must achieve. Shows difficulty alerts ("Mathematically Impossible", "High Difficulty", "Moderately Achievable").

### 6. Persistence
Features LocalStorage synchronization, meaning your academic records are saved locally and persist across browser refreshes.

---

## 📐 Mathematical Formulation

### Semester Grade Point Average (SGPA)
$$\text{SGPA} = \frac{\sum_{i=1}^{n} (C_i \times GP_i)}{\sum_{i=1}^{n} C_i}$$
Where:
- $C_i$ = Credit weight of course $i$
- $GP_i$ = Grade points associated with the letter grade achieved:
  - **S** = 10, **A** = 9, **B** = 8, **C** = 7, **D** = 6, **E** = 5, **F** / **N** = 0

### Cumulative Grade Point Average (CGPA)
$$\text{CGPA} = \frac{\sum_{j=1}^{m} (\text{SGPA}_j \times C_{\text{sem}_j})}{\sum_{j=1}^{m} C_{\text{sem}_j}} = \frac{\sum \text{All Earned Grade Points}}{\sum \text{All Registered Credits}}$$

### Target SGPA Formula
$$\text{Required SGPA} = \frac{(\text{CGPA}_{\text{target}} \times C_{\text{total}}) - (\text{CGPA}_{\text{current}} \times C_{\text{current}})}{C_{\text{remaining}}}$$
Where:
- $C_{\text{total}} = C_{\text{current}} + C_{\text{remaining}}$

---

## 🛠️ Technology Stack
- **Structure**: Semantic HTML5
- **Styling**: Modern CSS3 Custom Variables, Flexbox, Grid, Glassmorphic filters (`backdrop-filter`), and CSS Keyframe animations.
- **Logic**: Vanilla ES6+ Javascript (DOM manipulation, math solvers, and local storage syncing).
- **Icons**: FontAwesome v6.4

---

## ⚡ Deployment
This static web app is optimized for seamless zero-config deployment on Vercel's Hobby plan:
1. Push code to the GitHub repository.
2. Link the repository to your Vercel Dashboard.
3. Vercel automatically detects the HTML entry point and deploys it globally.
