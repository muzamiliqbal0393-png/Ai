// ---- Self-contained answer engine (no external API needed) ----
// Works fully standalone once hosted on the university website — no API key,
// no server dependency, no CORS issues. Every answer is drawn directly from
// the official Fall 2026 admissions poster.
const INTENTS = [
  {
    id: 'admission_calendar',
    keywords: ['date', 'dates', 'calendar', 'schedule', 'closing', 'deadline', 'merit list', 'merit', 'last date', 'kab', 'tareekh', 'تاریخ', 'commence', 'start admission', 'entrance test', 'interview'],
    answer: `**Semester Fall 2026 — Admission Calendar**
- Admission Commencement: **01 July 2026**
- Closing Date: **10 August 2026**
- Entrance Test & Interviews (M.Phil): 11 August 2026
- Entrance Test & Interviews (PhD): 12 August 2026
- 1st Merit List (Undergraduate): 12 August 2026
- 1st Merit List (M.Phil & PhD): 13 August 2026
- Last date to deposit fee (1st list): 17 August 2026
- 2nd Merit List: 19 August 2026
- Last date to deposit fee (2nd list): 21 August 2026
- 3rd Merit List: 24 August 2026
- Last date to deposit fee (3rd/Final list): 26 August 2026
- Change of Program: 26–27 August 2026
- Commencement of Classes: **01 September 2026**

Please note: the University may change these dates without prior notice — always confirm on **www.uon.edu.pk**.`
  },
  {
    id: 'how_to_apply',
    keywords: ['apply', 'application', 'how to join', 'admission form', 'challan', 'fee submit', 'online form', 'register', 'kese apply', 'apply kre', 'darkhast'],
    answer: `**How to Apply**
1. Go to **admissions.uon.edu.pk**
2. Create a new account
3. Fill out the online admission form
4. Generate the bank challan (Rs. 1,000 per programme, Rs. 1,000 for each additional programme)
5. Pay the fee at any Bank of Punjab branch or via any online payment method
6. Upload the paid challan to the admission portal
7. Submit hard copies of the form with all required documents to the Admission Office

Make sure all information and documents are complete to avoid delays. Eligibility criteria: uon.edu.pk/university/admission_policies`
  },
  {
    id: 'programs',
    keywords: ['program', 'programs', 'degree', 'course', 'courses', 'subjects', 'which subjects', 'offered', 'computer science', 'bba', 'economics', 'fine arts', 'physical education'],
    answer: `**Programs Offered — Fall 2026**
**BS:** Computer Science (Computer Science & Software Engineering dept.), Fine Arts, Mass Communication & Media, Education, Psychology, Heritage & Tourism, Physical Education, Chemistry, Mathematics, Biochemistry, Biotechnology, Zoology, Physics, Environmental Sciences, Botany, Food Science & Technology, English (Literature), English (Linguistics), Urdu, BBA, Economics, Accounting & Finance

**Pharmacy:** Doctor of Pharmacy

**M.Phil:** Mass Communication & Media, Education, Chemistry, Botany, Biochemistry, Physics, Mathematics, Zoology, Environmental Science, Food Science & Technology, Management Sciences

**PhD:** Mass Communication & Media, Education, Chemistry, Zoology, Biochemistry, Mathematics, Management & Administrative Sciences

Ask me about any specific program (like BS, M.Phil, or PhD) if you'd like more detail.`
  },
  {
    id: 'scholarships',
    keywords: ['scholarship', 'scholarships', 'financial aid', 'fee waiver', 'wazifa', 'vc talent', 'hec', 'honhaar'],
    answer: `**Scholarships & Financial Assistance**
- Need-based scholarships
- The Vice Chancellor Talent Scholarships
- HEC scholarships
- Chief Minister Honhaar Scholarship Program
- Various public & private organization scholarships and government-funded financial assistance schemes

Visit the Admissions Office or admissions.uon.edu.pk for eligibility details.`
  },
  {
    id: 'fee',
    keywords: ['fee', 'fees', 'tuition', 'how much', 'kitni fee', 'fee structure', 'cost', 'semester fee', 'admission fee'],
    answer: `**University of Narowal (UON) Fee Structure**
UoN maintains the lowest fee structure in the region. Below is the estimated semester-wise fee breakdown:
- **Admission Processing Fee:** **Rs. 1,000** per program (plus Rs. 1,000 for each additional program applied).
- **BS Programs (Morning):** **Rs. 22,000 to Rs. 30,000** per semester (depending on the discipline; sciences and IT are on the higher side of this range).
- **BS Programs (Self-Support/Evening):** **Rs. 45,000 to Rs. 50,000** per semester.
- **M.Phil Programs:** Approximately **Rs. 50,000** per semester.
- **PhD Programs:** Approximately **Rs. 45,000 to Rs. 50,000** per semester (excluding research thesis/exam fees).
- **Payment Mode:** Deposited via bank challan form at any **Bank of Punjab (BOP)** branch.
- **Late Fee Fine:** Applicable as per university rules if paid after the deadline.

For the exact fee voucher of your specific program, please log in to **admissions.uon.edu.pk** or visit the Admissions/Treasurer Office.`
  },
  {
    id: 'facilities',
    keywords: ['hostel', 'transport', 'bus', 'facility', 'facilities', 'mosque', 'masjid', 'lab', 'laboratory', 'sports', 'campus'],
    answer: `**Key Facilities at UoN**
- Separate modern hostels for boys and girls with full facilities
- Self-operated transport on almost all local routes, plus a CM transport facility from adjacent areas of Narowal
- A beautiful mosque replicating the Great Mosque of Cordoba
- State-of-the-art laboratories and research facilities
- Access to 15 international-standard sports facilities at the National Sports City, Narowal
- A vast 808-Kanal campus with Islamic architectural heritage
- Modern guest houses and faculty residences, including a young faculty hostel`
  },
  {
    id: 'why_join',
    keywords: ['why join', 'why should i join', 'why uon', 'why narowal', 'benefit', 'advantage', 'kyun join', 'kyu join'],
    answer: `**Why Join University of Narowal?**
- The lowest fee structure among public and private universities
- Highly qualified and experienced faculty, many with PhDs from top national/international institutions
- Modern labs, research facilities, and an industry-aligned curriculum
- Safe, beautiful 808-Kanal campus with hostel and transport facilities
- Strong scholarship support: need-based, VC Talent, HEC, and CM Honhaar Program
- A growing public-sector institution built for critical thinking and innovation`
  },
  {
    id: 'islamia_college',
    keywords: ['islamia college', 'f.sc', 'fsc', 'fa ', 'ics', 'i.com', 'icom', 'intermediate', 'college section'],
    answer: `**Islamia College Narowal** (College Section, University of Narowal), formerly Government Islamia College, offers **F.Sc (Pre-Medical & Pre-Engineering), FA (Arts & IT), ICS, and I.Com**.
Visit the College in person to collect, complete, and submit forms.
Contact: 0542-920059 · incharge.college@uon.edu.pk`
  },
  {
    id: 'about',
    keywords: ['about university', 'history', 'when established', 'founded', 'vision', 'who founded', 'ahsan iqbal', 'narowal act', 'faculties', 'departments'],
    answer: `University of Narowal (UoN) was established in **April 2018** as an independent public-sector university, approved by an act of the Provincial Assembly, located on Shakargarh Road, Narowal, Punjab. It currently has around **7,000 students** across BS, M.Phil, and PhD programs.

**Faculties:** Social Science · Language & Linguistics · Food & Nutrition · Computing & IT · Business & Economics · Art & Design · Science · Pharmacy — each with its own departments offering modern classrooms and well-equipped research labs.

More info: www.uon.edu.pk`
  },
  {
    id: 'contact',
    keywords: ['contact', 'office timing', 'office hours', 'phone', 'email', 'address', 'location', 'issue', 'problem', 'complaint', 'stuck', 'campus'],
    answer: `**Contact & Office Timing**
- Admissions Office hours: **Monday to Saturday, 8:00 AM – 4:00 PM** — please visit in person if you're facing any issue
- Admissions helpline: 0542-920328 · admissions@uon.edu.pk
- General enquiries: 0542-920051 · info@uon.edu.pk
- Website: www.uon.edu.pk · Admission portal: admissions.uon.edu.pk

**Campuses:**
- New Campus — 3KM Shakargarh Road, Narowal
- Old Campus — Circular Road, Narowal`
  },
  {
    id: 'greeting_salam',
    keywords: ['assalamualaikum', 'assalam o alaikum', 'assalam-o-alaikum', 'asalam o alaikum', 'asalamualaikum', 'salam alaikum', 'aoa', 'salam'],
    answer: `Walaikumsalam! Welcome to the University of Narowal AI Assistant. How can I help you today?`
  },
  {
    id: 'greeting_hello',
    keywords: ['hello', 'hi', 'hey', 'hey there', 'good morning', 'good afternoon', 'good evening'],
    answer: `Hello! How can I help you today?`
  },
  {
    id: 'how_are_you',
    keywords: ['how are you', 'how r u', 'kaise ho', 'kesy ho', 'kaisay ho', 'kya hal hai', 'kya haal hai'],
    answer: `I'm doing well, thank you! How can I help you today?`
  },
  {
    id: 'who_are_you',
    keywords: ['who are you', 'what are you', 'what can you do', 'aap kon ho', 'tum kon ho', 'ap kon ho'],
    answer: `I'm the AI Assistant for the University of Narowal. I can help you with admissions, programs, scholarships, fees, facilities, and contact details. Just ask me anything!`
  },
  {
    id: 'thanks',
    keywords: ['thank you', 'thanks', 'shukriya', 'shukria', 'bohat shukriya'],
    answer: `You're welcome! Is there anything else I can help you with?`
  },
  {
    id: 'goodbye',
    keywords: ['bye', 'goodbye', 'allah hafiz', 'khuda hafiz', 'see you', 'take care'],
    answer: `Goodbye! Feel free to come back anytime you have questions about admissions. Good luck!`
  },
  {
    id: 'wellbeing_ack',
    keywords: ['i am fine', 'i m fine', 'main theek hn', 'mai theek hn', 'me theek hn', 'alhamdulillah'],
    answer: `Glad to hear that! How can I help you today?`
  },
  {
    id: 'admission_criteria',
    keywords: ['criteria', 'eligibility', 'marks', 'percentage', 'cgpa', 'merit calculation', 'open merit', 'kitne marks', 'open merit formula', 'how much marks'],
    answer: `**Admission Eligibility & Merit Criteria**
- **BS Programs:** Minimum **50% marks** in Intermediate (FSc/ICS/FA/I.Com or equivalent).
- **Merit Formula:** Calculated as **30% Matriculation marks + 70% Intermediate marks**.
- **Age Limit:** Maximum **24 years for males** and **25 years for females** (no age relaxation).
- **M.Phil Programs:** Relevant 16-year degree with minimum **2.5 CGPA** (semester system) or **55% marks** (annual system), and pass the UoN Entry Test (min 50% score).
- **PhD Programs:** MS/M.Phil degree in relevant field with minimum **3.0 CGPA** (semester system) or **First Division** (annual system), plus clear GAT Subject Test (min 60% score).`
  },
  {
    id: 'laptop_scheme',
    keywords: ['laptop', 'laptops', 'laptop scheme', 'cm laptop', 'pm laptop', 'lap top', 'scheem', 'honhaar scholarship'],
    answer: `**Punjab CM Laptop Scheme & Scholarships**
- **CM Punjab Laptop Scheme Eligibility:**
  * Must hold a Punjab domicile.
  * Must be a regular student at UoN (usually 1st or 2nd semester of 4-year BS programs).
  * Must have secured a minimum of **65% marks** in Intermediate (FA/FSc/ICS) for general BS programs, or **80% marks** for professional/medical programs.
  * Must not have received a laptop in any prior government scheme.
- **Honhaar Scholarship:** High merit students can apply for the Chief Minister Honhaar Scholarship Program. UoN has established a dedicated information desk at the Admin Block to assist with registrations.
- For details, visit the Financial Aid Office or apply online at the government portal.`
  },
  {
    id: 'ypdc',
    keywords: ['ypdc', 'youth peace', 'parliamentary', 'president', 'it wing', 'research and it', 'research wing', 'mohsan', 'faiza', 'mohsin'],
    answer: `**Youth Peace and Development Corps (YPDC) — UoN Chapter**
- **What is YPDC?** YPDC is a national youth empowerment initiative by the Ministry of Planning, Development & Special Initiatives, Government of Pakistan (under the "Youth Ki Uraan" umbrella championed by Federal Minister Prof. Ahsan Iqbal).
- **Purpose:** It fosters leadership, civic engagement, peacebuilding, and professional development among students.
- **UON Chapter Advisors:** Mr. Muhammad Mohsin and Dr. Faiza Bashir (operating under the Directorate of Student Affairs).
- **Youth Development Center (YDC):** Led by Focal Person **Dr. Azaz Ali Ather Bukhari** and Assistant Director **Ms. Maryam Sabir** at the UON Admin Block.
- **Research & IT Wing:** A dedicated student sub-division of YPDC UON focusing on research methodology training (quantitative data analysis, research workshops) and IT/technical campus support.
- **President/Cabinet:** Managed internally by the student cabinet under Student Affairs guidance. Contact the YDC office for current student representatives.`
  },
  {
    id: 'program_counts',
    keywords: ['how many programs', 'total programs', 'counts', 'bs count', 'mphil count', 'phd count', 'how many BS', 'how many M.Phil', 'how many PhD'],
    answer: `**UON Degree Program Counts**
The University of Narowal offers programs across 17 different academic departments:
- **BS (Undergraduate):** **23 programs** in total (including 22 BS disciplines such as CS, BBA, Chemistry, English, etc., plus 1 five-year Doctor of Pharmacy / Pharm-D program).
- **M.Phil:** **11 programs** (Education, Chemistry, Botany, Biochemistry, Physics, Mathematics, Zoology, Mass Comm, Environmental Science, Food Science, and Management Sciences).
- **PhD:** **7 programs** (Education, Chemistry, Zoology, Biochemistry, Mathematics, Mass Comm, and Management Sciences).`
  },
  {
    id: 'documents_required',
    keywords: ['documents', 'document', 'required documents', 'files', 'attach', 'submitting documents', 'attested', 'chalan', 'original documents'],
    answer: `**Documents Required for UON Admission**
When reporting to the Admission Office for verification and fee challan issuance, you must bring the **original documents** and **one set of attested photocopies** containing:
1. Printed Admission Application Form (from admissions.uon.edu.pk)
2. Original paid processing fee challan (Rs. 1,000)
3. Matric/SSC Degree & Transcript (DMC)
4. Intermediate/HSSC Degree & Transcript (DMC)
5. CNIC of the applicant or B-Form
6. Father's / Guardian's CNIC
7. Domicile Certificate (specifically Punjab domicile)
8. Character Certificate from the last institution attended
9. 4-6 Passport-size photographs (blue background)
10. Equivalence Certificate from IBCC (if O/A Level background)
11. MS/M.Phil transcript & degree (for PhD applicants only)
12. GAT/Entry Test result card (if applicable)`
  },
  {
    id: 'student_faqs',
    keywords: ['hostel fee', 'transport routes', 'morning evening', 'refund policy', 'age relaxation', 'refund', 'bus route', 'evening shift'],
    answer: `**Student FAQs (Transport, Hostels, & Shifts)**
- **Transport Routes:** UON self-operated buses run on almost all local routes of Narowal and surrounding areas, plus a CM transport facility.
- **Hostel Facilities:** Separate, secure modern hostels for male and female students with dining, security, and internet facilities.
- **Morning & Evening Shifts:** Most BS programs are offered in the Morning shift. Selected popular programs (like BS CS, BBA, Zoology, English) are also offered in the Self-Support/Evening shift.
- **Fee Refund Policy:** As per HEC policy:
  * 100% refund of tuition fee up to 7th day of commencement of classes.
  * 50% refund up to 15th day of commencement of classes.
  * No refund after the 15th day of classes.
- **Age Relaxation:** Strict age limits apply (24 for males, 25 for females) at closing. Any relaxation must be officially approved under university policy for reserved seats.`
  },
  {
    id: 'bs_programs',
    keywords: ['bs', 'bs program', 'bs programs', 'bs degree', 'bs degrees', 'undergraduate', 'bachelor', 'bachelors'],
    answer: `**BS Programs Offered at UoN (23 total):**
Computer Science, Software Engineering, BBA, Economics, Accounting & Finance, English (Literature), English (Linguistics), Urdu, Fine Arts, Mass Communication & Media, Education, Psychology, Heritage & Tourism, Physical Education, Chemistry, Mathematics, Biochemistry, Biotechnology, Zoology, Physics, Environmental Sciences, Botany, Food Science & Technology, plus Doctor of Pharmacy (Pharm-D — 5-year).`
  },
  {
    id: 'bs_eligibility',
    keywords: ['bs eligibility', 'bs criteria', 'bs marks', 'bs merit', 'bs requirement'],
    answer: `**BS Admission Eligibility:**
- Minimum **50% marks** in Intermediate (FSc/FA/ICS/I.Com or equivalent).
- Pharm-D requires **60% marks** in FSc Pre-Medical.
- Merit Formula: **30% Matric + 70% Intermediate marks**.
- Age Limit: **24 years (male)** / **25 years (female)** — no relaxation.`
  },
  {
    id: 'bs_fee',
    keywords: ['bs fee', 'bs fees', 'bs tuition', 'bs kitni fee', 'undergraduate fee'],
    answer: `**BS Fee Structure:**
- Morning Shift: **Rs. 22,000 – 30,000** per semester.
- Self-Support/Evening: **Rs. 45,000 – 50,000** per semester.
- Admission Processing Fee: **Rs. 1,000**.`
  },
  {
    id: 'mphil_programs',
    keywords: ['mphil', 'm.phil', 'm phil', 'mphil program', 'mphil programs', 'mphil degree', 'postgraduate', 'masters'],
    answer: `**M.Phil Programs Offered at UoN (11 total):**
Mass Communication & Media, Education, Chemistry, Botany, Biochemistry, Physics, Mathematics, Zoology, Environmental Science, Food Science & Technology, Management Sciences.`
  },
  {
    id: 'mphil_eligibility',
    keywords: ['mphil eligibility', 'mphil criteria', 'mphil marks', 'mphil merit', 'mphil requirement', 'ms eligibility'],
    answer: `**M.Phil Admission Eligibility:**
- Relevant BS/MSc (16-year education) with minimum **2.5 CGPA** (Semester) or **55% marks** (Annual).
- Must pass UoN Entry Test or GAT General with minimum **50% score**.`
  },
  {
    id: 'mphil_fee',
    keywords: ['mphil fee', 'mphil fees', 'mphil tuition', 'mphil kitni fee'],
    answer: `**M.Phil Fee Structure:**
- Semester Fee: Approximately **Rs. 50,000** per semester.
- Admission Processing Fee: **Rs. 1,000**.`
  },
  {
    id: 'phd_programs',
    keywords: ['phd', 'ph.d', 'ph d', 'phd program', 'phd programs', 'phd degree', 'doctorate'],
    answer: `**PhD Programs Offered at UoN (7 total):**
Mass Communication & Media, Education, Chemistry, Zoology, Biochemistry, Mathematics, Management & Administrative Sciences.`
  },
  {
    id: 'phd_eligibility',
    keywords: ['phd eligibility', 'phd criteria', 'phd marks', 'phd merit', 'phd requirement'],
    answer: `**PhD Admission Eligibility:**
- Relevant MS/M.Phil degree with minimum **3.0 CGPA** (Semester) or **First Division** (Annual).
- Must clear **GAT Subject Test** or GRE Subject Test with minimum **60% score**.`
  },
  {
    id: 'phd_fee',
    keywords: ['phd fee', 'phd fees', 'phd tuition', 'phd kitni fee'],
    answer: `**PhD Fee Structure:**
- Semester Fee: Approximately **Rs. 45,000 – 50,000** per semester (excluding research thesis/exam fees).
- Admission Processing Fee: **Rs. 1,000**.`
  },
  {
    id: 'last_date',
    keywords: ['last date', 'closing date', 'kab band', 'deadline', 'last day', 'aakhri date', 'akhri tareekh'],
    answer: `**Admission Last Date:** **10 August 2026**.
After this date, no new applications will be accepted for Fall 2026.`
  },
  {
    id: 'dept_it',
    keywords: ['computer science', 'cs', 'software engineering', 'se', 'it', 'programming', 'coding', 'computing'],
    answer: `**Department of Computer Science & Software Engineering**
- **BS Programs Offered:** BS Computer Science (BS CS), BS Software Engineering (BS SE).
- **Shifts:** Morning & Self-Support (Evening).
- **Eligibility:** Minimum **50% marks** in Intermediate (FSc Pre-Engineering, ICS with Math, or equivalent) or DAE.
- **Merit Formula:** 30% Matric marks + 70% Intermediate marks.`
  },
  {
    id: 'dept_business',
    keywords: ['bba', 'business', 'accounting', 'finance', 'management', 'mba', 'commerce', 'business administration'],
    answer: `**Department of Business & Management Sciences**
- **BS Programs Offered:** BBA (Bachelor of Business Administration), BS Accounting & Finance.
- **Postgraduate:** M.Phil Management Sciences.
- **Shifts:** Morning & Self-Support.
- **Eligibility:** Minimum **50% marks** in Intermediate (FA, FSc, ICS, I.Com or equivalent).
- **Merit Formula:** 30% Matric marks + 70% Intermediate marks.`
  },
  {
    id: 'dept_lifesciences',
    keywords: ['biotech', 'biotechnology', 'biochem', 'biochemistry', 'zoology', 'botany', 'biology', 'bio'],
    answer: `**Faculty of Life Sciences**
- **BS Programs Offered:** BS Biochemistry, BS Biotechnology, BS Zoology, BS Botany.
- **Postgraduate:** M.Phil & PhD in Zoology, Biochemistry, Botany.
- **Shifts:** Morning (some also Evening, confirm at desk).
- **Eligibility:** Minimum **50% marks** in Intermediate (FSc Pre-Medical or equivalent).
- **Merit Formula:** 30% Matric marks + 70% Intermediate marks.`
  },
  {
    id: 'dept_physicalsciences',
    keywords: ['chemistry', 'physics', 'math', 'maths', 'mathematics', 'environmental science', 'environmental sciences'],
    answer: `**Faculty of Science (Physical Sciences)**
- **BS Programs Offered:** BS Chemistry, BS Physics, BS Mathematics, BS Environmental Sciences.
- **Postgraduate:** M.Phil & PhD in Chemistry, Mathematics, Physics, Environmental Science.
- **Shifts:** Morning & Evening.
- **Eligibility:** Minimum **50% marks** in Intermediate (FSc Pre-Engineering/Pre-Medical/ICS for Math/Physics; FSc for Chemistry/Environmental Science).
- **Merit Formula:** 30% Matric marks + 70% Intermediate marks.`
  },
  {
    id: 'dept_food',
    keywords: ['food science', 'food technology', 'nutrition', 'food science and technology', 'fst'],
    answer: `**Department of Food Science & Technology**
- **BS Program Offered:** BS Food Science & Technology.
- **Postgraduate:** M.Phil Food Science & Technology.
- **Shifts:** Morning.
- **Eligibility:** Minimum **50% marks** in Intermediate (FSc Pre-Medical or equivalent).
- **Merit Formula:** 30% Matric marks + 70% Intermediate marks.`
  },
  {
    id: 'dept_languages',
    keywords: ['english', 'urdu', 'linguistics', 'literature', 'english literature', 'english linguistics'],
    answer: `**Faculty of Languages & Linguistics**
- **BS Programs Offered:** BS English (Literature), BS English (Linguistics), BS Urdu.
- **Shifts:** Morning & Self-Support.
- **Eligibility:** Minimum **50% marks** in Intermediate (FA, FSc, ICS, I.Com or equivalent).
- **Merit Formula:** 30% Matric marks + 70% Intermediate marks.`
  },
  {
    id: 'dept_socialsciences',
    keywords: ['fine arts', 'art', 'design', 'mass communication', 'media', 'journalism', 'education', 'psychology', 'physical education', 'sports science', 'heritage', 'tourism'],
    answer: `**Faculty of Social Sciences, Arts & Design**
- **BS Programs Offered:** BS Fine Arts, BS Mass Communication & Media, BS Education, BS Psychology, BS Physical Education, BS Heritage & Tourism.
- **Postgraduate:** M.Phil & PhD in Education, Mass Communication & Media.
- **Shifts:** Morning.
- **Eligibility:** Minimum **50% marks** in Intermediate (FA, FSc, ICS, I.Com or equivalent).
- **Merit Formula:** 30% Matric marks + 70% Intermediate marks.`
  },
  {
    id: 'dept_pharmacy',
    keywords: ['pharmacy', 'pharm-d', 'pharmd', 'doctor of pharmacy', 'd-pharm', 'd pharmacy', 'medicine'],
    answer: `**Faculty of Pharmacy (Doctor of Pharmacy)**
- **Program Offered:** Doctor of Pharmacy (Pharm-D) — a 5-year professional degree.
- **Shifts:** Morning.
- **Eligibility:** Minimum **60% marks** in Intermediate (FSc Pre-Medical or equivalent).
- **Merit Formula:** 30% Matric marks + 70% Intermediate marks.`
  },
  {
    id: 'dept_economics',
    keywords: ['economics', 'eco'],
    answer: `**Department of Economics**
- **Program Offered:** BS Economics.
- **Shifts:** Morning & Self-Support.
- **Eligibility:** Minimum **50% marks** in Intermediate (FA, FSc, ICS, I.Com or equivalent).
- **Merit Formula:** 30% Matric marks + 70% Intermediate marks.`
  }
];

function findBestIntent(text) {
  const clean = ' ' + text.toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ') + ' ';
  let best = null, bestScore = 0;
  for (const intent of INTENTS) {
    let score = 0;
    for (const kw of intent.keywords) {
      const kwClean = ' ' + kw.toLowerCase().replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ') + ' ';
      if (clean.includes(kwClean)) score += kw.length > 4 ? 2 : 1;
    }
    if (score > bestScore) { bestScore = score; best = intent; }
  }
  return bestScore > 0 ? best : null;
}

const FALLBACK_ANSWER = `I don't have verified information on that in the Fall 2026 admissions data. Please visit the **Admissions Office, Monday to Saturday, 8:00 AM – 4:00 PM**, call **0542-920328**, or email **admissions@uon.edu.pk** for an accurate answer.`;

const panel = document.getElementById('panel');
const launcherBtn = document.getElementById('launcherBtn');
const closeBtn = document.getElementById('closeBtn');
const themeBtn = document.getElementById('themeBtn');
const messagesEl = document.getElementById('messages');
const input = document.getElementById('input');
const sendBtn = document.getElementById('sendBtn');
const micBtn = document.getElementById('micBtn');
const disclaimer = document.getElementById('disclaimer');

let isDark = false;

launcherBtn.addEventListener('click', () => {
  panel.classList.add('open');
  launcherBtn.style.display = 'none';
  if (messagesEl.children.length === 0) showWelcome();
});
closeBtn.addEventListener('click', () => {
  panel.classList.remove('open');
  launcherBtn.style.display = 'flex';
});
themeBtn.addEventListener('click', () => {
  isDark = !isDark;
  document.body.setAttribute('data-theme', isDark ? 'dark' : 'light');
});

function showWelcome() {
  const wrap = document.createElement('div');
  wrap.className = 'msg ai';
  wrap.innerHTML = `
    <div class="avatar"><img src="logo.png" alt="UoN" style="width:100%;height:100%;object-fit:cover;border-radius:50%;"></div>
    <div class="bubble">
      <p>Assalam-o-Alaikum 👋 Welcome to the University of Narowal AI Assistant.</p>
      <p>Admissions for <strong>Semester Fall 2026</strong> are open. I can help with admission dates, programs, scholarships, how to apply, and more. What would you like to know?</p>
    </div>
  `;
  messagesEl.appendChild(wrap);

  const chips = document.createElement('div');
  chips.className = 'chips';
  ['Admission Calendar', 'How to Apply', 'Programs Offered', 'Scholarships', 'Why Join UoN?', 'Contact & Office Timing'].forEach(q => {
    const c = document.createElement('button');
    c.className = 'chip';
    c.textContent = q;
    c.onclick = () => { input.value = q; sendMessage(); };
    chips.appendChild(c);
  });
  messagesEl.appendChild(chips);
}

function scrollBottom() {
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function addUserMessage(text) {
  const wrap = document.createElement('div');
  wrap.className = 'msg user';
  wrap.innerHTML = `<div class="avatar">You</div><div class="bubble"></div>`;
  wrap.querySelector('.bubble').textContent = text;
  messagesEl.appendChild(wrap);
  scrollBottom();
}

function renderMarkdownLite(text) {
  let html = text
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .split('\n\n').map(p => {
      if (/^- /m.test(p)) {
        const items = p.split('\n').filter(l => l.trim().startsWith('-')).map(l => `<li>${l.replace(/^- /, '')}</li>`).join('');
        return `<ul>${items}</ul>`;
      }
      return `<p>${p.replace(/\n/g, '<br>')}</p>`;
    }).join('');
  return html;
}

// Point this at your backend. Same-origin "/api/chat" works once the widget
// is served by the backend itself (see server/README.md). If you host the
// widget separately, set the full URL, e.g. "https://api.yoursite.com/api/chat".
const API_ENDPOINT = '/api/chat';

let conversation = [];

async function sendMessage() {
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  input.style.height = 'auto';
  addUserMessage(text);
  sendBtn.disabled = true;

  const aiWrap = document.createElement('div');
  aiWrap.className = 'msg ai';
  aiWrap.innerHTML = `<div class="avatar"><img src="logo.png" alt="UoN" style="width:100%;height:100%;object-fit:cover;border-radius:50%;"></div><div class="bubble"><div class="typing"><span></span><span></span><span></span></div></div>`;
  messagesEl.appendChild(aiWrap);
  scrollBottom();
  const bubble = aiWrap.querySelector('.bubble');

  conversation.push({ role: 'user', content: text });

  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: conversation })
    });
    if (!response.ok || !response.body) throw new Error('Backend not reachable');

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let full = '';
    bubble.innerHTML = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      full += decoder.decode(value, { stream: true });
      bubble.innerHTML = renderMarkdownLite(full) + '<span class="cursor">▍</span>';
      scrollBottom();
    }
    bubble.innerHTML = renderMarkdownLite(full);
    addCopyButton(bubble, full);
    conversation.push({ role: 'assistant', content: full });
  } catch (err) {
    // Backend not running / unreachable — fall back to the local answer engine
    // so the widget still works, just without free-form understanding.
    conversation.pop();
    const intent = findBestIntent(text);
    const answer = intent ? intent.answer : FALLBACK_ANSWER;
    await new Promise(r => setTimeout(r, 350));
    bubble.innerHTML = '';
    const step = Math.max(2, Math.floor(answer.length / 60));
    for (let i = 0; i < answer.length; i += step) {
      bubble.innerHTML = renderMarkdownLite(answer.slice(0, i + step)) + '<span class="cursor">▍</span>';
      scrollBottom();
      await new Promise(r => setTimeout(r, 12));
    }
    bubble.innerHTML = renderMarkdownLite(answer);
    addCopyButton(bubble, answer);
  }

  sendBtn.disabled = false;
  scrollBottom();
}

function addCopyButton(bubble, text) {
  const btn = document.createElement('button');
  btn.className = 'copy-btn';
  btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg> Copy`;
  btn.onclick = () => {
    navigator.clipboard.writeText(text);
    btn.innerHTML = 'Copied ✓';
    setTimeout(() => btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg> Copy`, 1500);
  };
  bubble.appendChild(btn);
}

sendBtn.addEventListener('click', sendMessage);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});
input.addEventListener('input', () => {
  input.style.height = 'auto';
  input.style.height = Math.min(input.scrollHeight, 90) + 'px';
});

// Voice input (Web Speech API)
let recognition = null;
let listening = false;
if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  recognition.continuous = false;
  recognition.interimResults = false;
  recognition.onresult = (e) => {
    input.value = e.results[0][0].transcript;
  };
  recognition.onend = () => {
    listening = false;
    micBtn.classList.remove('listening');
  };
}
micBtn.addEventListener('click', () => {
  if (!recognition) { alert('Voice input is not supported in this browser.'); return; }
  if (listening) { recognition.stop(); return; }
  listening = true;
  micBtn.classList.add('listening');
  recognition.start();
});