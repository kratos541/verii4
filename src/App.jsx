import { useState, useRef, useEffect } from "react";

/* ─────────────────────────────────────────
   ALL PAKISTAN LAWS — law book style
───────────────────────────────────────── */
const ALL_LAWS = [
  /* ── TAX ── */
  {
    id:"ntn", title:"NTN Registration — Income Tax Ordinance 2001",
    cat:"Tax", sub:"Federal · Every business",
    icon:"🪪", color:"#1e40af", bg:"#dbeafe",
    provinces:["All"], types:["retail","wholesale","food","manufacturing","services","it","medical","pharmacy","education","construction","trading"],
    minRevM:0, minEmp:1,
    badge:"Mandatory for all",
    deadline:null, penalty:50000,
    summary:"Every business and self-employed individual must obtain a National Tax Number (NTN) from FBR. Required for opening a business bank account, government contracts, and all major transactions.",
    steps:[
      "Visit iris.fbr.gov.pk and register with your CNIC",
      "Obtain NTN certificate within 24–48 hours",
      "Use NTN on all invoices and official correspondence",
    ],
    authority:"FBR", phone:"051-111-772-772", url:"https://iris.fbr.gov.pk",
    penalty_detail:"PKR 50,000 fine for not registering",
  },
  {
    id:"income-tax-return", title:"Annual Income Tax Return Filing",
    cat:"Tax", sub:"Federal · Every business",
    icon:"📊", color:"#1e40af", bg:"#dbeafe",
    provinces:["All"], types:["retail","wholesale","food","manufacturing","services","it","medical","pharmacy","education","construction","trading"],
    minRevM:0, minEmp:1,
    badge:"Deadline: 30 Sep",
    deadline:"2025-09-30", penalty:100000,
    summary:"Every business must file an annual income tax return by 30 September. Filing keeps you on the Active Taxpayer List (ATL), which gives you lower withholding tax rates on all transactions including bank withdrawals, property, and vehicles.",
    steps:[
      "Maintain books of accounts throughout the year",
      "File return on iris.fbr.gov.pk before 30 September",
      "Check ATL status at fbr.gov.pk/atu",
    ],
    authority:"FBR", phone:"051-111-772-772", url:"https://iris.fbr.gov.pk",
    penalty_detail:"PKR 100,000 + double withholding tax on all transactions",
  },
  {
    id:"sales-tax", title:"Sales Tax Registration — STRN",
    cat:"Tax", sub:"Federal · Turnover > PKR 10M",
    icon:"🧾", color:"#1e40af", bg:"#dbeafe",
    provinces:["All"], types:["retail","wholesale","food","manufacturing","trading"],
    minRevM:10, minEmp:1,
    badge:"Urgent — businesses being sealed",
    deadline:"2025-06-18", penalty:50000,
    summary:"Businesses with annual turnover above PKR 10 million must register for Sales Tax, obtain STRN from FBR, file monthly returns by 18th of each month, and issue computerised invoices for sales above PKR 50,000.",
    steps:[
      "Register on iris.fbr.gov.pk — get STRN in 24–48 hours",
      "Purchase FBR-certified POS machine (PKR 35,000–80,000)",
      "File monthly return by 18th of each month",
      "Issue computerised invoices for sales above PKR 50,000",
    ],
    authority:"FBR", phone:"051-111-772-772", url:"https://iris.fbr.gov.pk",
    penalty_detail:"PKR 50,000 + business sealing",
  },
  {
    id:"fbr-pos", title:"FBR POS Integration Mandate",
    cat:"Tax", sub:"Federal · Turnover > PKR 5M",
    icon:"🖥️", color:"#1e40af", bg:"#dbeafe",
    provinces:["All"], types:["retail","food","wholesale","trading"],
    minRevM:5, minEmp:1,
    badge:"Deadline: Aug 1",
    deadline:"2025-08-01", penalty:50000,
    summary:"All retailers and restaurants with turnover above PKR 5 million must integrate their POS system with FBR's PRAL system for real-time digital invoicing by August 1, 2025.",
    steps:[
      "Buy an FBR-certified POS machine",
      "Register POS on FBR IRIS portal",
      "Integrate with PRAL real-time system",
    ],
    authority:"FBR", phone:"051-111-772-772", url:"https://fbr.gov.pk",
    penalty_detail:"PKR 50,000 fine + STRN suspension",
  },
  {
    id:"withholding-tax", title:"Withholding Tax Deduction (Section 153)",
    cat:"Tax", sub:"Federal · Large businesses",
    icon:"✂️", color:"#1e40af", bg:"#dbeafe",
    provinces:["All"], types:["manufacturing","services","it","construction","trading","wholesale"],
    minRevM:5, minEmp:10,
    badge:"Monthly obligation",
    deadline:null, penalty:200000,
    summary:"Businesses making payments for services, rent, or contracts above certain thresholds must deduct withholding tax at source and deposit with FBR by 15th of the following month.",
    steps:[
      "Identify all payments subject to withholding (services, rent)",
      "Deduct correct WHT rate from each payment",
      "Deposit to FBR by 15th of next month via IRIS",
    ],
    authority:"FBR", phone:"051-111-772-772", url:"https://iris.fbr.gov.pk",
    penalty_detail:"200% of tax amount + 12% annual surcharge",
  },
  /* ── LABOUR ── */
  {
    id:"eobi", title:"EOBI Registration (5+ Employees)",
    cat:"Labour", sub:"Federal · 5+ employees",
    icon:"👴", color:"#7c3aed", bg:"#ede9fe",
    provinces:["All"], types:["retail","wholesale","food","manufacturing","services","it","medical","pharmacy","education","construction","trading"],
    minRevM:0, minEmp:5,
    badge:"Mandatory — audits ongoing",
    deadline:null, penalty:50000,
    summary:"All businesses with 5 or more employees must register with EOBI. Employer pays 5% of minimum wage per employee monthly (PKR 1,850/employee). Provides pension to workers on retirement.",
    steps:[
      "Register at eobi.gov.pk",
      "Register each employee and get EOBI cards issued",
      "Pay PKR 1,850 per employee by 15th of each month",
    ],
    authority:"EOBI", phone:"111-000-231", url:"https://eobi.gov.pk",
    penalty_detail:"PKR 50,000 + 3 years backdated contributions",
  },
  {
    id:"punjab-wages", title:"Punjab Minimum Wage — PKR 37,000/month",
    cat:"Labour", sub:"Punjab · All employers",
    icon:"💵", color:"#7c3aed", bg:"#ede9fe",
    provinces:["Punjab"], types:["retail","wholesale","food","manufacturing","services","it","medical","pharmacy","education","construction","trading"],
    minRevM:0, minEmp:2,
    badge:"Effective July 1, 2025",
    deadline:"2025-07-01", penalty:25000,
    summary:"All employers in Punjab must pay a minimum of PKR 37,000/month to unskilled workers and PKR 45,000 to semi-skilled workers effective July 1, 2025. Labour inspectors check payroll records without notice.",
    steps:[
      "Review all employee salaries before July 1",
      "Update payroll — every worker minimum PKR 37,000",
      "Post minimum wage notice at your business entrance",
    ],
    authority:"Punjab Labour Dept", phone:"042-111-000-601", url:"https://labour.punjab.gov.pk",
    penalty_detail:"PKR 25,000 per employee + possible imprisonment",
  },
  {
    id:"sindh-wages", title:"Sindh Minimum Wage — PKR 35,000/month",
    cat:"Labour", sub:"Sindh · All employers",
    icon:"💵", color:"#7c3aed", bg:"#ede9fe",
    provinces:["Sindh"], types:["retail","wholesale","food","manufacturing","services","it","medical","pharmacy","education","construction","trading"],
    minRevM:0, minEmp:2,
    badge:"Effective July 1, 2025",
    deadline:"2025-07-01", penalty:20000,
    summary:"All Sindh employers must pay minimum PKR 35,000/month for unskilled and PKR 42,000 for semi-skilled workers. Sindh Labour Department runs monthly compliance drives in Karachi.",
    steps:[
      "Verify all Sindh employees earn at least PKR 35,000",
      "Issue revised salary slips",
      "Post wage notice at your premises",
    ],
    authority:"Sindh Labour Dept", phone:"021-111-000-101", url:"https://labour.sindh.gov.pk",
    penalty_detail:"PKR 20,000 per violation + back wages",
  },
  {
    id:"pessi", title:"PESSI Registration — Punjab Social Security",
    cat:"Labour", sub:"Punjab · 5+ employees",
    icon:"🏥", color:"#7c3aed", bg:"#ede9fe",
    provinces:["Punjab"], types:["retail","wholesale","food","manufacturing","services","it","medical","pharmacy","education","construction","trading"],
    minRevM:0, minEmp:5,
    badge:"Mandatory",
    deadline:null, penalty:30000,
    summary:"Punjab businesses with 5+ employees earning below PKR 45,000/month must register with PESSI and pay 6% of wages monthly. Provides free healthcare to all registered workers and their families.",
    steps:[
      "Register at pessi.punjab.gov.pk",
      "Register all eligible employees",
      "Pay 6% of each eligible worker's wages monthly by 15th",
    ],
    authority:"PESSI", phone:"042-35761599", url:"https://pessi.punjab.gov.pk",
    penalty_detail:"PKR 30,000 + all backdated contributions",
  },
  /* ── OPERATIONS / CLOSING TIMES ── */
  {
    id:"punjab-closing", title:"Punjab Shop Closing Times",
    cat:"Operations", sub:"Punjab · All shops",
    icon:"🕙", color:"#059669", bg:"#d1fae5",
    provinces:["Punjab"], types:["retail","wholesale","food","services","trading","education"],
    minRevM:0, minEmp:1,
    badge:"Nightly enforcement",
    deadline:null, penalty:25000,
    summary:"All Punjab commercial establishments must close by their mandated times: Restaurants & food: 10 PM. Retail shops: 8 PM. Wedding halls: 10 PM. Medical stores: exempt (24hr). Grocery essentials: until midnight. Rangers and district administration conduct nightly raids.",
    steps:[
      "Know your business category closing time",
      "Post closing time notice at entrance",
      "Train all staff to close on time — even mid-customer",
    ],
    authority:"District Admin Punjab", phone:"042-111-000-601", url:null,
    penalty_detail:"PKR 25,000 on-spot fine + sealing for repeat offenders",
    closingTimes:{food:"10:00 PM",retail:"8:00 PM",wholesale:"8:00 PM",services:"8:00 PM",pharmacy:"24 Hours (exempt)",medical:"24 Hours (exempt)"},
  },
  {
    id:"sindh-closing", title:"Sindh / Karachi Shop Closing Times",
    cat:"Operations", sub:"Sindh · Zone-wise rules",
    icon:"🌙", color:"#059669", bg:"#d1fae5",
    provinces:["Sindh"], types:["retail","wholesale","food","services","trading","education"],
    minRevM:0, minEmp:1,
    badge:"Rangers enforcing",
    deadline:null, penalty:20000,
    summary:"Sindh commercial closing times: Retail in Saddar/Tariq Road/Hyderi: 10 PM. Restaurants in Defence/Clifton: midnight. Restaurants in other areas: 11 PM. Karachi commercial areas: 10 PM. Rangers conduct nightly enforcement.",
    steps:[
      "Check your zone's specific closing time",
      "Post closing time at shop entrance",
      "Ensure lights and signage off at required time",
    ],
    authority:"Sindh Admin / Rangers", phone:"021-111-000-101", url:null,
    penalty_detail:"PKR 20,000 fine + sealing",
  },
  /* ── LICENSING ── */
  {
    id:"trade-licence", title:"Trade Licence — Municipal Corporation",
    cat:"Licensing", sub:"All provinces · Every business",
    icon:"📋", color:"#d97706", bg:"#fef3c7",
    provinces:["All"], types:["retail","wholesale","food","manufacturing","services","medical","pharmacy","education","construction","trading"],
    minRevM:0, minEmp:1,
    badge:"Annual renewal Dec 31",
    deadline:"2025-12-31", penalty:15000,
    summary:"Every business at a physical location needs a Trade Licence from the local Municipal Corporation. Required for bank accounts and all government registrations. Fee: PKR 3,000–50,000/year based on turnover. Businesses can be sealed immediately without any court order.",
    steps:[
      "Visit your city's Municipal Corporation with documents",
      "Pay annual fee (PKR 3,000–50,000 based on size)",
      "Display licence at premises — renew by Dec 31 every year",
    ],
    authority:"City Municipal Corporation", phone:null, url:null,
    penalty_detail:"PKR 15,000 + immediate closure",
  },
  {
    id:"secp", title:"SECP Annual Filing — Companies Act 2017",
    cat:"Licensing", sub:"Federal · Pvt Ltd / SMC",
    icon:"🏛️", color:"#d97706", bg:"#fef3c7",
    provinces:["All"], types:["retail","wholesale","food","manufacturing","services","it","medical","pharmacy","education","construction","trading"],
    minRevM:0, minEmp:1,
    badge:"Annual AGM filing",
    deadline:null, penalty:500000,
    summary:"All SECP-registered companies (Pvt Ltd, SMC) must hold an Annual General Meeting within 4 months of financial year end and file annual return within 30 days. Non-filing results in strike-off — losing legal status permanently.",
    steps:[
      "Hold AGM within 4 months of year end",
      "File annual return at eservices.secp.gov.pk within 30 days",
      "File Form 29 for any change in directors or address",
    ],
    authority:"SECP", phone:"051-921-0255", url:"https://eservices.secp.gov.pk",
    penalty_detail:"PKR 500,000 + daily PKR 1,000 + company strike-off",
  },
  /* ── FOOD SAFETY ── */
  {
    id:"pfa", title:"Punjab Food Authority (PFA) Licence",
    cat:"Food Safety", sub:"Punjab · Food businesses",
    icon:"🍽️", color:"#dc2626", bg:"#fee2e2",
    provinces:["Punjab"], types:["food"],
    minRevM:0, minEmp:1,
    badge:"8,000+ sealed in 2025",
    deadline:"2025-12-31", penalty:100000,
    summary:"All food businesses in Punjab (restaurants, bakeries, caterers, sweet shops, food manufacturers) must have a PFA licence. All food-handling staff must have medical certificates (typhoid, hepatitis A). PFA conducts surprise inspections — 400 businesses sealed in Lahore in one week.",
    steps:[
      "Apply at pfa.punjab.gov.pk",
      "Get food handler medical certificates for ALL staff handling food",
      "Maintain temperature logs and pest control contract",
    ],
    authority:"Punjab Food Authority", phone:"042-111-111-587", url:"https://pfa.punjab.gov.pk",
    penalty_detail:"PKR 100,000 + immediate sealing + food destruction",
  },
  {
    id:"sfa", title:"Sindh Food Authority (SFA) Licence",
    cat:"Food Safety", sub:"Sindh · Food businesses",
    icon:"🌮", color:"#dc2626", bg:"#fee2e2",
    provinces:["Sindh"], types:["food"],
    minRevM:0, minEmp:1,
    badge:"Crackdown ongoing",
    deadline:"2025-12-31", penalty:50000,
    summary:"All food businesses in Sindh must obtain an SFA licence and pass hygiene inspections. Staff medical certificates required. SFA conducts surprise raids in Karachi, Hyderabad, and Sukkur.",
    steps:[
      "Apply at sfa.gos.pk",
      "Get all food-handling staff medical certificates",
      "Pass SFA hygiene inspection",
    ],
    authority:"Sindh Food Authority", phone:"021-111-000-773", url:"https://sfa.gos.pk",
    penalty_detail:"PKR 50,000 + sealing",
  },
  /* ── MEDICAL / PHARMACY ── */
  {
    id:"drap", title:"Drug Sale Licence — DRAP",
    cat:"Medical", sub:"Federal · Pharmacies",
    icon:"💊", color:"#0891b2", bg:"#e0f2fe",
    provinces:["All"], types:["pharmacy","medical"],
    minRevM:0, minEmp:1,
    badge:"Must have before selling",
    deadline:null, penalty:500000,
    summary:"Any business selling, distributing, or storing pharmaceutical drugs must obtain a Drug Sale Licence from DRAP. A registered pharmacist (B.Pharm or Pharm.D) must be present during all business hours.",
    steps:[
      "Apply at dra.gov.pk",
      "Hire a registered pharmacist to be present at all times",
      "Display Drug Sale Licence and pharmacist's degree at counter",
    ],
    authority:"DRAP", phone:"051-9106316", url:"https://dra.gov.pk",
    penalty_detail:"PKR 500,000 + imprisonment up to 5 years",
  },
  {
    id:"pmdc", title:"PMDC Registration — Doctors & Clinics",
    cat:"Medical", sub:"Federal · Doctors / Clinics",
    icon:"⚕️", color:"#0891b2", bg:"#e0f2fe",
    provinces:["All"], types:["medical"],
    minRevM:0, minEmp:1,
    badge:"Mandatory for practice",
    deadline:null, penalty:100000,
    summary:"All doctors and medical practitioners must be registered with PMDC (Pakistan Medical and Dental Council) to legally practice. Clinics must display PMDC registration. Running a clinic without PMDC is a criminal offence.",
    steps:[
      "Register/renew PMDC licence at pmdc.gov.pk",
      "Display PMDC certificate at clinic",
      "Renew licence every 3 years",
    ],
    authority:"PMDC", phone:"051-2894970", url:"https://pmdc.gov.pk",
    penalty_detail:"PKR 100,000 + licence revocation",
  },
  /* ── CONSTRUCTION ── */
  {
    id:"pec", title:"PEC Licence — Pakistan Engineering Council",
    cat:"Construction", sub:"Federal · Engineers / Contractors",
    icon:"⚙️", color:"#92400e", bg:"#fef3c7",
    provinces:["All"], types:["construction"],
    minRevM:0, minEmp:1,
    badge:"Mandatory for contracts",
    deadline:null, penalty:200000,
    summary:"All engineering firms and construction contractors must be registered with PEC. Required to bid on government contracts, housing projects, and commercial construction. Licence must be renewed annually.",
    steps:[
      "Apply at pec.org.pk",
      "Provide CVs of qualified engineers on staff",
      "Renew annually before licence expiry",
    ],
    authority:"Pakistan Engineering Council", phone:"051-2276262", url:"https://pec.org.pk",
    penalty_detail:"PKR 200,000 + disqualification from government contracts",
  },
  /* ── IT / SERVICES ── */
  {
    id:"pra-services", title:"PRA — Sales Tax on Services (Punjab)",
    cat:"Tax", sub:"Punjab · Service businesses",
    icon:"🖥️", color:"#1e40af", bg:"#dbeafe",
    provinces:["Punjab"], types:["services","it","education","construction"],
    minRevM:3, minEmp:1,
    badge:"If not registered",
    deadline:null, penalty:50000,
    summary:"Service businesses in Punjab providing taxable services (IT, consulting, legal, marketing, events) must register with PRA for Sales Tax on Services. Rate: 16%. Monthly returns filed by 15th.",
    steps:[
      "Register at pra.punjab.gov.pk",
      "Obtain PRA registration number",
      "File monthly return by 15th of each month",
    ],
    authority:"PRA Punjab", phone:"042-111-000-131", url:"https://pra.punjab.gov.pk",
    penalty_detail:"PKR 50,000 + back taxes for all unregistered periods",
  },
  {
    id:"srb-services", title:"SRB — Sales Tax on Services (Sindh)",
    cat:"Tax", sub:"Sindh · Service businesses",
    icon:"💻", color:"#1e40af", bg:"#dbeafe",
    provinces:["Sindh"], types:["services","it","education","construction"],
    minRevM:2, minEmp:1,
    badge:"SRB audit drive",
    deadline:null, penalty:50000,
    summary:"Service businesses in Sindh must register with SRB for Sales Tax on Services. IT companies, consultants, advertising agencies, and event planners are all covered. Rate: 13%. Monthly returns by 15th.",
    steps:[
      "Register at srb.gos.pk",
      "Obtain SRB registration number",
      "File monthly return by 15th",
    ],
    authority:"SRB Sindh", phone:"021-35680015", url:"https://srb.gos.pk",
    penalty_detail:"PKR 50,000 + 100% penalty on back taxes",
  },
  /* ── EDUCATION ── */
  {
    id:"private-school-reg", title:"Private School Registration",
    cat:"Education", sub:"Provincial · Schools & Academies",
    icon:"🎓", color:"#065f46", bg:"#d1fae5",
    provinces:["All"], types:["education"],
    minRevM:0, minEmp:1,
    badge:"Must register",
    deadline:null, penalty:50000,
    summary:"All private schools, academies, and coaching centres must be registered with the relevant provincial education department. Inspections check teacher qualifications, fee structures, and safety standards.",
    steps:[
      "Apply to your provincial Education Department",
      "Submit teacher qualification documents",
      "Pass premises safety inspection",
    ],
    authority:"Provincial Education Dept", phone:null, url:null,
    penalty_detail:"PKR 50,000 + immediate closure",
  },
];

/* ─────────────────────────────────────────
   INSTAGRAM-STYLE NEWS WITH REAL IMAGES
───────────────────────────────────────── */
const NEWS = [
  {
    id:"n1",
    img:"https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&q=80",
    headline:"FBR Seals 1,200 Shops in Lahore, Karachi & Islamabad",
    caption:"FBR deployed 1,200 field officers sealing retail and wholesale businesses without STRN. Operations ongoing in Anarkali, Saddar, and Blue Area — businesses sealed on the spot without warning.",
    source:"Dawn News", sourceIcon:"📰", h:2,
    cat:"Tax", catColor:"#ef4444",
    mag:"high",
    provinces:["All"], types:["retail","wholesale","trading","food"],
    stats:[{n:"1,200",l:"Shops sealed"},{n:"PKR 200K",l:"Fine per shop"},{n:"All cities",l:"Affected"}],
    action:"Register on FBR IRIS at iris.fbr.gov.pk immediately. Even businesses under the PKR 10M threshold should have an NTN to show inspectors.",
    urgency:"🚨 URGENT — ACTION TODAY",
    likes:2847, comments:412,
  },
  {
    id:"n2",
    img:"https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=600&q=80",
    headline:"Punjab Minimum Wage Rising to PKR 37,000 — July 1",
    caption:"Punjab government officially notified PKR 37,000 as the new minimum wage. Labour inspectors will start checking payroll records from July 5th. Every employee below this amount is a PKR 25,000 fine.",
    source:"The News", sourceIcon:"📱", h:5,
    cat:"Labour", catColor:"#3b82f6",
    mag:"high",
    provinces:["Punjab"], types:["retail","wholesale","food","manufacturing","services","it","medical","pharmacy","education","construction","trading"],
    stats:[{n:"PKR 37K",l:"New minimum"},{n:"July 1",l:"Effective"},{n:"PKR 25K",l:"Per worker fine"}],
    action:"Update ALL salaries before July 1. Print and post the minimum wage notice at your entrance — inspectors check for this first.",
    urgency:"🚨 URGENT — BEFORE JULY 1",
    likes:1923, comments:287,
  },
  {
    id:"n3",
    img:"https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80",
    headline:"PFA Seals 400 Restaurants in Lahore in One Week",
    caption:"Punjab Food Authority sealed 400 food establishments in Lahore this week. #1 reason: staff handling food without medical certificates. Getting certificates costs PKR 500 per person and takes just 3 days.",
    source:"Geo News", sourceIcon:"📺", h:8,
    cat:"Food Safety", catColor:"#f59e0b",
    mag:"high",
    provinces:["Punjab"], types:["food"],
    stats:[{n:"400",l:"Sealed this week"},{n:"8,000+",l:"Sealed in 2025"},{n:"PKR 100K",l:"Max fine"}],
    action:"Get food handler medical certificates for ALL food-handling staff this week. Renew your PFA licence at pfa.punjab.gov.pk.",
    urgency:"🚨 URGENT",
    likes:3102, comments:534,
  },
  {
    id:"n4",
    img:"https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80",
    headline:"District Admin Fining Shops Open After 8 PM — Nightly Raids",
    caption:"District administrations across Punjab are conducting nightly operations. Shops found open after closing time face PKR 25,000 on-spot fine. Repeat offenders are sealed the same night without any court order.",
    source:"ARY News", sourceIcon:"📺", h:3,
    cat:"Operations", catColor:"#059669",
    mag:"high",
    provinces:["All"], types:["retail","food","services","trading","wholesale"],
    stats:[{n:"PKR 25K",l:"On-spot fine"},{n:"8–10 PM",l:"Closing time"},{n:"Nightly",l:"Enforcement"}],
    action:"Know your closing time. Retail: 8 PM. Restaurants: 10 PM. Train all staff. Close on time every night.",
    urgency:"⚠️ NIGHTLY RISK",
    likes:4521, comments:891,
  },
  {
    id:"n5",
    img:"https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80",
    headline:"2.8 Million Non-Filers Face Double Bank Tax Rates",
    caption:"FBR updated Active Taxpayer List. Non-filers now pay 0.6% withholding on every cash withdrawal vs 0.1% for filers — 6x more expensive. Property purchases cost 10.5% vs 3% for filers.",
    source:"Express Tribune", sourceIcon:"📰", h:18,
    cat:"Tax", catColor:"#ef4444",
    mag:"medium",
    provinces:["All"], types:["retail","wholesale","food","manufacturing","services","it","medical","pharmacy","education","construction","trading"],
    stats:[{n:"2.8M",l:"Non-filers"},{n:"6×",l:"Higher bank tax"},{n:"Sep 30",l:"Deadline"}],
    action:"File your return at iris.fbr.gov.pk before September 30. Check your ATL status at fbr.gov.pk/atu. Filing is free.",
    urgency:"⚠️ FILE BEFORE SEP 30",
    likes:1654, comments:203,
  },
  {
    id:"n6",
    img:"https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
    headline:"EOBI Audit Drive — Unregistered Employers Getting Notices",
    caption:"EOBI is cross-referencing FBR payroll data. Businesses with 5+ employees on FBR records but unregistered with EOBI are receiving audit notices demanding 3 years of backdated contributions plus PKR 50,000 fine.",
    source:"Business Recorder", sourceIcon:"📊", h:12,
    cat:"Labour", catColor:"#7c3aed",
    mag:"high",
    provinces:["All"], types:["retail","wholesale","food","manufacturing","services","it","medical","pharmacy","education","construction","trading"],
    stats:[{n:"3 years",l:"Backdated fine"},{n:"PKR 50K",l:"Registration fine"},{n:"5+ staff",l:"Threshold"}],
    action:"Register at eobi.gov.pk now if you have 5+ employees. Calculate what you owe and negotiate a payment plan before they contact you.",
    urgency:"🚨 URGENT",
    likes:987, comments:156,
  },
  {
    id:"n7",
    img:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    headline:"SECP to Strike Off 50,000 Companies for Non-Filing",
    caption:"SECP announced it will strike off companies that have not filed annual returns for 2+ years. Struck-off companies lose legal status immediately — bank accounts frozen, all contracts become void.",
    source:"Dawn", sourceIcon:"📰", h:20,
    cat:"Corporate", catColor:"#6366f1",
    mag:"medium",
    provinces:["All"], types:["retail","wholesale","food","manufacturing","services","it","medical","pharmacy","education","construction","trading"],
    stats:[{n:"50,000",l:"Companies targeted"},{n:"Void",l:"All contracts"},{n:"PKR 500K",l:"Max fine"}],
    action:"File your SECP annual return at eservices.secp.gov.pk immediately if overdue. Takes 30 minutes online.",
    urgency:"⚠️ CHECK STATUS",
    likes:742, comments:98,
  },
];

/* ─────────────────────────────────────────
   REFERENCE DATA
───────────────────────────────────────── */
const BIZ_TYPES=[
  {v:"retail",        l:"Retail / General Store",    i:"🛍️"},
  {v:"wholesale",     l:"Wholesale / Distribution",  i:"📦"},
  {v:"food",          l:"Restaurant / Food",         i:"🍽️"},
  {v:"manufacturing", l:"Manufacturing",             i:"🏭"},
  {v:"services",      l:"Professional Services",     i:"💼"},
  {v:"it",            l:"IT / Software",             i:"💻"},
  {v:"medical",       l:"Medical / Clinic",          i:"🏥"},
  {v:"pharmacy",      l:"Pharmacy",                  i:"💊"},
  {v:"education",     l:"School / Academy",          i:"🎓"},
  {v:"construction",  l:"Construction",              i:"🏗️"},
  {v:"trading",       l:"Import / Export",           i:"🚢"},
];
const PROVINCES=["Punjab","Sindh","KPK","Balochistan","Islamabad"];
const CITIES={Punjab:["Lahore","Rawalpindi","Faisalabad","Multan","Gujranwala","Sialkot"],Sindh:["Karachi","Hyderabad","Sukkur","Larkana"],KPK:["Peshawar","Abbottabad","Mardan"],Balochistan:["Quetta","Gwadar"],Islamabad:["Islamabad"]};
const REG_TYPES=[{v:"sole",l:"Sole Proprietorship"},{v:"partnership",l:"Partnership"},{v:"pvt",l:"Private Limited (Pvt Ltd)"},{v:"smc",l:"Single Member Company (SMC)"},{v:"trust",l:"Trust / NGO"}];
const REV_BANDS=[{l:"Under PKR 1M",v:0.5},{l:"PKR 1M–5M",v:3},{l:"PKR 5M–10M",v:7.5},{l:"PKR 10M–30M",v:20},{l:"PKR 30M–100M",v:65},{l:"Above PKR 100M",v:150}];
const EMP_BANDS=[{l:"Just me",v:1},{l:"2–4",v:3},{l:"5–10",v:7},{l:"11–25",v:18},{l:"26–50",v:38},{l:"51–100",v:75},{l:"100+",v:150}];
const LICENCE_TYPES=["NTN","STRN (Sales Tax)","Trade Licence","EOBI","PESSI","PFA Licence","SECP","Drug Sale Licence (DRAP)","Import/Export Licence"];
const DESIGNATIONS=["Owner","Director","CEO","Managing Partner","Manager","Proprietor"];

/* ─────────────────────────────────────────
   HELPERS
───────────────────────────────────────── */
const bizLabel=v=>BIZ_TYPES.find(t=>t.v===v)?.l||v;
const bizIcon =v=>BIZ_TYPES.find(t=>t.v===v)?.i||"🏢";
const daysUntil=d=>d?Math.ceil((new Date(d)-new Date())/86400000):null;
function matchLaw(law,biz){
  return(law.provinces.includes("All")||law.provinces.includes(biz.province))&&
         (law.types.includes(biz.type)||(biz.type==="pharmacy"&&law.types.includes("medical")))&&
         biz.revM>=(law.minRevM||0)&&biz.emp>=(law.minEmp||1);
}
function matchNews(n,biz){
  return(n.provinces.includes("All")||n.provinces.includes(biz.province))&&
         (n.types.includes(biz.type)||(biz.type==="pharmacy"&&n.types.includes("medical")));
}
function riskColor(s){return s>=70?"#ef4444":s>=40?"#f59e0b":"#10b981";}

/* ─────────────────────────────────────────
   DESIGN
───────────────────────────────────────── */
const G={
  heading:"'Fraunces','Playfair Display',Georgia,serif",
  body:"'DM Sans',system-ui,sans-serif",
  mono:"'DM Mono',monospace",
  night:"#070714",navy:"#0f172a",
  card:"#ffffff",surface:"#f5f4f2",
  border:"#e2e8f0",muted:"#64748b",
  green:"#059669",red:"#ef4444",amber:"#f59e0b",
  indigo:"#4f46e5",violet:"#7c3aed",pk:"#01411C",
};
function injectFonts(){
  if(document.getElementById("vf4"))return;
  const l=document.createElement("link");
  l.id="vf4";l.rel="stylesheet";
  l.href="https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500;700&family=DM+Sans:wght@400;500;600&family=DM+Mono&display=swap";
  document.head.appendChild(l);
}
const IS={width:"100%",padding:"11px 13px",borderRadius:10,border:"1.5px solid #e2e8f0",fontSize:13,fontFamily:"inherit",color:G.navy,background:"#f8fafc",outline:"none",boxSizing:"border-box"};
const SS={...IS,appearance:"none",cursor:"pointer"};
const BP={width:"100%",padding:"13px",borderRadius:12,border:"none",background:`linear-gradient(135deg,${G.indigo},${G.violet})`,color:"#fff",fontSize:14,fontWeight:600,cursor:"pointer",fontFamily:"inherit"};
const BS={...BP,background:"#fff",color:G.navy,border:"1.5px solid #e2e8f0",boxShadow:"none"};

function Badge({c="gray",children}){
  const m={red:["#fee2e2","#b91c1c"],amber:["#fef3c7","#92400e"],green:["#d1fae5","#065f46"],blue:["#dbeafe","#1e40af"],violet:["#ede9fe","#5b21b6"],gray:["#f1f5f9","#475569"]};
  const[bg,fg]=m[c]||m.gray;
  return<span style={{background:bg,color:fg,fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:20,whiteSpace:"nowrap"}}>{children}</span>;
}

/* ─────────────────────────────────────────
   ONBOARDING
───────────────────────────────────────── */
function Onboarding({onDone}){
  const[step,setStep]=useState(0);
  const[biz,setBiz]=useState({name:"",ownerName:"",designation:"Owner",phone:"",type:"",province:"",city:"",address:"",regType:"sole",ntn:"",revM:3,emp:3,licences:[],products:""});
  const[err,setErr]=useState("");
  const upd=(k,v)=>setBiz(p=>({...p,[k]:v}));
  const toggle=l=>setBiz(p=>({...p,licences:p.licences.includes(l)?p.licences.filter(x=>x!==l):[...p.licences,l]}));
  const STEPS=["Who You Are","Business & Location","Size & Registration","Your Licences"];
  const next=()=>{
    if(step===0&&(!biz.name.trim()||!biz.ownerName.trim()||!biz.phone.trim()))return setErr("Please fill in business name, owner name, and phone.");
    if(step===1&&(!biz.type||!biz.province||!biz.city||!biz.address.trim()))return setErr("Please fill in all fields.");
    if(step===2&&!biz.regType)return setErr("Please select registration type.");
    setErr("");
    if(step===3)return onDone({...biz,typeLabel:bizLabel(biz.type),revLabel:REV_BANDS.find(b=>b.v===biz.revM)?.l||"",empLabel:EMP_BANDS.find(b=>b.v===biz.emp)?.l||""});
    setStep(s=>s+1);
  };
  return(
    <div style={{minHeight:"100vh",background:`radial-gradient(ellipse at 20% 10%,#01411C,#070714 60%)`,display:"flex",alignItems:"center",justifyContent:"center",padding:20,fontFamily:G.body}}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}@keyframes up{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}@keyframes pulse{0%,100%{opacity:1}50%{opacity:.35}}`}</style>
      <div style={{width:"100%",maxWidth:480,animation:"up .5s ease"}}>
        <div style={{textAlign:"center",marginBottom:30}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:12,background:"rgba(255,255,255,.07)",border:"1px solid rgba(255,255,255,.12)",borderRadius:16,padding:"10px 22px",marginBottom:10}}>
            <div style={{width:38,height:38,borderRadius:11,background:"linear-gradient(135deg,#01411C,#059669)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>✓</div>
            <div>
              <div style={{fontFamily:G.heading,fontSize:28,color:"#fff",letterSpacing:"-1px",lineHeight:1}}>Verifill</div>
              <div style={{fontSize:9,color:"rgba(255,255,255,.3)",letterSpacing:".2em",textTransform:"uppercase",marginTop:1}}>Pakistan Compliance AI 🇵🇰</div>
            </div>
          </div>
          <p style={{color:"rgba(255,255,255,.3)",fontSize:12,lineHeight:1.8}}>Every law. Every deadline. Every fine you must avoid.<br/>Specific to YOUR business.</p>
        </div>
        <div style={{display:"flex",gap:4,marginBottom:5}}>
          {STEPS.map((_,i)=><div key={i} style={{flex:1,height:3,borderRadius:2,background:i<=step?"#059669":"rgba(255,255,255,.1)",transition:"background .3s"}}/>)}
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:16}}>
          <span style={{fontSize:11,color:"rgba(255,255,255,.3)"}}>Step {step+1} of {STEPS.length}</span>
          <span style={{fontSize:11,color:"#6ee7b7",fontWeight:600}}>{STEPS[step]}</span>
        </div>
        <div style={{background:G.card,borderRadius:22,padding:"22px 20px",boxShadow:"0 32px 80px rgba(0,0,0,.5)"}}>
          {step===0&&(<div style={{animation:"up .3s ease"}}>
            <h2 style={{fontFamily:G.heading,fontSize:20,color:G.navy,marginBottom:4}}>Tell us who you are</h2>
            <p style={{fontSize:12,color:G.muted,marginBottom:16,lineHeight:1.7}}>We use this to pre-fill government letters for you.</p>
            {[{l:"Business / Shop name",k:"name",ph:"e.g. Al-Noor General Store"},{l:"Owner / Manager name",k:"ownerName",ph:"e.g. Muhammad Ahmad"},{l:"WhatsApp / Phone",k:"phone",ph:"e.g. 0300-1234567"}].map(f=>(
              <div key={f.k} style={{marginBottom:12}}>
                <label style={{fontSize:12,fontWeight:600,color:G.navy,display:"block",marginBottom:4}}>{f.l}</label>
                <input value={biz[f.k]} onChange={e=>upd(f.k,e.target.value)} placeholder={f.ph} style={IS}/>
              </div>
            ))}
            <label style={{fontSize:12,fontWeight:600,color:G.navy,display:"block",marginBottom:4}}>Your role</label>
            <select value={biz.designation} onChange={e=>upd("designation",e.target.value)} style={SS}>
              {DESIGNATIONS.map(d=><option key={d}>{d}</option>)}
            </select>
          </div>)}
          {step===1&&(<div style={{animation:"up .3s ease"}}>
            <h2 style={{fontFamily:G.heading,fontSize:20,color:G.navy,marginBottom:4}}>Business type & location</h2>
            <p style={{fontSize:12,color:G.muted,marginBottom:14,lineHeight:1.7}}>Laws differ by province — your closing time, wages, and food safety rules all depend on where you are.</p>
            <label style={{fontSize:12,fontWeight:600,color:G.navy,display:"block",marginBottom:5}}>Type of business</label>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:12}}>
              {BIZ_TYPES.map(t=>(
                <button key={t.v} onClick={()=>upd("type",t.v)} style={{padding:"8px 8px",borderRadius:10,border:`2px solid ${biz.type===t.v?G.indigo:G.border}`,background:biz.type===t.v?"#eef2ff":"#fff",color:biz.type===t.v?G.indigo:G.navy,fontSize:11,fontWeight:500,cursor:"pointer",textAlign:"left",fontFamily:G.body,display:"flex",alignItems:"center",gap:5,transition:"all .15s"}}>
                  <span style={{fontSize:14}}>{t.i}</span>{t.l}
                </button>
              ))}
            </div>
            <label style={{fontSize:12,fontWeight:600,color:G.navy,display:"block",marginBottom:4}}>Province</label>
            <select value={biz.province} onChange={e=>{upd("province",e.target.value);upd("city","");}} style={{...SS,marginBottom:10}}>
              <option value="">Select province…</option>
              {PROVINCES.map(p=><option key={p}>{p}</option>)}
            </select>
            {biz.province&&<>
              <label style={{fontSize:12,fontWeight:600,color:G.navy,display:"block",marginBottom:4}}>City</label>
              <select value={biz.city} onChange={e=>upd("city",e.target.value)} style={{...SS,marginBottom:10}}>
                <option value="">Select city…</option>
                {(CITIES[biz.province]||[]).map(c=><option key={c}>{c}</option>)}
              </select>
            </>}
            <label style={{fontSize:12,fontWeight:600,color:G.navy,display:"block",marginBottom:4}}>Full address</label>
            <input value={biz.address} onChange={e=>upd("address",e.target.value)} placeholder="e.g. Shop 5, Al-Hamra Market" style={IS}/>
          </div>)}
          {step===2&&(<div style={{animation:"up .3s ease"}}>
            <h2 style={{fontFamily:G.heading,fontSize:20,color:G.navy,marginBottom:4}}>Size & registration</h2>
            <p style={{fontSize:12,color:G.muted,marginBottom:14,lineHeight:1.7}}>Many laws have employee and revenue thresholds.</p>
            <label style={{fontSize:12,fontWeight:600,color:G.navy,display:"block",marginBottom:5}}>Registration type</label>
            <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:12}}>
              {REG_TYPES.map(r=>(
                <button key={r.v} onClick={()=>upd("regType",r.v)} style={{padding:"9px 12px",borderRadius:10,border:`2px solid ${biz.regType===r.v?G.indigo:G.border}`,background:biz.regType===r.v?"#eef2ff":"#fff",color:biz.regType===r.v?G.indigo:G.navy,fontSize:12,fontWeight:500,cursor:"pointer",textAlign:"left",fontFamily:G.body,transition:"all .15s"}}>
                  {r.l}
                </button>
              ))}
            </div>
            <label style={{fontSize:12,fontWeight:600,color:G.navy,display:"block",marginBottom:4}}>Annual revenue</label>
            <select value={biz.revM} onChange={e=>upd("revM",parseFloat(e.target.value))} style={{...SS,marginBottom:10}}>
              {REV_BANDS.map(b=><option key={b.v} value={b.v}>{b.l}</option>)}
            </select>
            <label style={{fontSize:12,fontWeight:600,color:G.navy,display:"block",marginBottom:4}}>Number of employees</label>
            <select value={biz.emp} onChange={e=>upd("emp",parseInt(e.target.value))} style={{...SS,marginBottom:10}}>
              {EMP_BANDS.map(b=><option key={b.v} value={b.v}>{b.l}</option>)}
            </select>
            <label style={{fontSize:12,fontWeight:600,color:G.navy,display:"block",marginBottom:4}}>NTN (if you have one)</label>
            <input value={biz.ntn} onChange={e=>upd("ntn",e.target.value)} placeholder="e.g. 1234567-8" style={IS}/>
          </div>)}
          {step===3&&(<div style={{animation:"up .3s ease"}}>
            <h2 style={{fontFamily:G.heading,fontSize:20,color:G.navy,marginBottom:4}}>Licences you already have</h2>
            <p style={{fontSize:12,color:G.muted,marginBottom:14,lineHeight:1.7}}>Tick what you have — we show you what is MISSING.</p>
            <div style={{display:"flex",flexDirection:"column",gap:5,marginBottom:12}}>
              {LICENCE_TYPES.map(l=>(
                <div key={l} onClick={()=>toggle(l)} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:10,border:`1.5px solid ${biz.licences.includes(l)?G.green:G.border}`,background:biz.licences.includes(l)?"#f0fdf4":"#fff",cursor:"pointer",transition:"all .15s"}}>
                  <div style={{width:18,height:18,borderRadius:5,border:`2px solid ${biz.licences.includes(l)?G.green:G.border}`,background:biz.licences.includes(l)?G.green:"#fff",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    {biz.licences.includes(l)&&<span style={{color:"#fff",fontSize:11}}>✓</span>}
                  </div>
                  <span style={{fontSize:12,color:G.navy}}>{l}</span>
                </div>
              ))}
            </div>
            <label style={{fontSize:12,fontWeight:600,color:G.navy,display:"block",marginBottom:4}}>What do you sell / do?</label>
            <input value={biz.products} onChange={e=>upd("products",e.target.value)} placeholder="e.g. clothing / biryani / web design" style={IS}/>
          </div>)}
          {err&&<p style={{color:G.red,fontSize:12,marginTop:10,fontWeight:600}}>⚠ {err}</p>}
          <div style={{display:"flex",gap:10,marginTop:20}}>
            {step>0&&<button onClick={()=>setStep(s=>s-1)} style={{...BS,flex:1}}>← Back</button>}
            <button onClick={next} style={{...BP,flex:2,background:step===3?`linear-gradient(135deg,${G.pk},${G.green})`:`linear-gradient(135deg,${G.indigo},${G.violet})`}}>
              {step===3?"✓ Build My Profile →":"Continue →"}
            </button>
          </div>
        </div>
        <p style={{textAlign:"center",color:"rgba(255,255,255,.18)",fontSize:11,marginTop:12}}>🇵🇰 {ALL_LAWS.length} Pakistan laws · Free</p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   DASHBOARD
───────────────────────────────────────── */
function Dashboard({biz,laws,news,onNav,onLaw,onNews}){
  const urgent=laws.filter(l=>{const d=daysUntil(l.deadline);return d!==null&&d<60;});
  const comp=laws.length?Math.max(0,100-Math.round(urgent.length/laws.length*100)):100;
  const closingLaw=laws.find(l=>l.id==="punjab-closing"||l.id==="sindh-closing");
  const closingTimes={food:"10:00 PM",retail:"8:00 PM",wholesale:"8:00 PM",services:"8:00 PM",construction:"8:00 PM",trading:"8:00 PM",pharmacy:"24 hrs (exempt)",medical:"24 hrs (exempt)",it:"8:00 PM",education:"8:00 PM",manufacturing:"Anytime"};
  const myClosing=closingTimes[biz.type]||"8:00 PM";

  return(
    <div style={{height:"100vh",overflowY:"auto",fontFamily:G.body}}>
      {/* Premium dark header */}
      <div style={{background:`linear-gradient(160deg,${G.night},#01170a 50%,#012a10)`,padding:"22px 18px 26px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-50,right:-50,width:180,height:180,borderRadius:"50%",background:"rgba(1,65,28,.15)",pointerEvents:"none"}}/>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:18}}>
          <div>
            <div style={{fontSize:10,color:"rgba(255,255,255,.3)",letterSpacing:".1em",textTransform:"uppercase",marginBottom:3}}>🇵🇰 Your Compliance Dashboard</div>
            <div style={{fontFamily:G.heading,fontSize:18,color:"#fff",letterSpacing:"-.3px",lineHeight:1.2,marginBottom:2}}>
              {biz.name.length>22?biz.name.slice(0,22)+"…":biz.name}
            </div>
            <div style={{fontSize:11,color:"rgba(255,255,255,.4)"}}>
              {bizIcon(biz.type)} {bizLabel(biz.type)} · {biz.city}, {biz.province}
            </div>
          </div>
          <div style={{background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.1)",borderRadius:12,padding:"6px 12px",display:"flex",alignItems:"center",gap:6}}>
            <span style={{fontFamily:G.heading,fontSize:14,color:"#6ee7b7"}}>✓</span>
            <span style={{fontFamily:G.heading,fontSize:13,color:"#fff"}}>Verifill</span>
          </div>
        </div>
        {/* Stats */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8}}>
          {[
            {n:laws.length,      l:"Laws",      col:"#f87171",bg:"rgba(248,113,113,.15)"},
            {n:urgent.length,    l:"Urgent",    col:"#fbbf24",bg:"rgba(251,191,36,.15)"},
            {n:news.length,      l:"News",      col:"#a78bfa",bg:"rgba(167,139,250,.15)"},
            {n:`${comp}%`,       l:"Score",     col:"#6ee7b7",bg:"rgba(110,231,183,.15)"},
          ].map((s,i)=>(
            <div key={i} style={{background:s.bg,borderRadius:12,padding:"10px 6px",textAlign:"center"}}>
              <div style={{fontSize:20,fontWeight:700,color:s.col,fontFamily:G.heading,lineHeight:1}}>{s.n}</div>
              <div style={{fontSize:9,color:"rgba(255,255,255,.4)",marginTop:3}}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{padding:"14px 16px 110px"}}>

        {/* ── CLOSING TIME WIDGET ── */}
        {closingLaw&&(
          <div onClick={()=>onLaw(closingLaw)} style={{background:"linear-gradient(135deg,#0a2010,#01411C)",borderRadius:16,padding:"16px 18px",marginBottom:12,cursor:"pointer",border:"1px solid rgba(5,150,105,.3)"}}>
            <div style={{fontSize:10,color:"rgba(255,255,255,.5)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:6}}>🕙 Your mandatory closing time tonight</div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{fontFamily:G.heading,fontSize:32,color:"#fff",lineHeight:1}}>{myClosing}</div>
                <div style={{fontSize:11,color:"rgba(255,255,255,.55)",marginTop:4}}>{bizLabel(biz.type)} in {biz.province}</div>
              </div>
              <div style={{textAlign:"right"}}>
                <div style={{padding:"5px 12px",borderRadius:20,background:"rgba(239,68,68,.3)",border:"1px solid rgba(239,68,68,.4)",fontSize:11,fontWeight:700,color:"#fca5a5",marginBottom:5}}>PKR 25,000 fine</div>
                <div style={{fontSize:10,color:"rgba(255,255,255,.4)"}}>if open after this time</div>
              </div>
            </div>
            <div style={{marginTop:10,paddingTop:10,borderTop:"1px solid rgba(255,255,255,.1)",fontSize:10,color:"rgba(255,255,255,.4)",display:"flex",justifyContent:"space-between"}}>
              <span>Tap to see full closing time rules</span><span style={{color:"#6ee7b7"}}>→</span>
            </div>
          </div>
        )}

        {/* ── MY LAWS ── */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <span style={{fontSize:12,fontWeight:700,color:G.navy}}>⚖️ Laws that apply to you ({laws.length})</span>
          <span onClick={()=>onNav("laws")} style={{fontSize:11,color:G.violet,cursor:"pointer",fontWeight:600}}>See all →</span>
        </div>
        {biz.licences.length===0&&(
          <div onClick={()=>onNav("laws")} style={{background:"linear-gradient(135deg,#fef3c7,#fde68a)",borderRadius:14,padding:"12px 14px",marginBottom:10,cursor:"pointer",border:"1px solid #fcd34d"}}>
            <div style={{fontSize:12,fontWeight:700,color:"#92400e",marginBottom:2}}>⚠️ No licences on file — you may be exposed</div>
            <div style={{fontSize:11,color:"#92400e"}}>Tap to see what you need → NTN, Trade Licence{biz.emp>=5?", EOBI":""}</div>
          </div>
        )}
        {laws.slice(0,4).map(law=>{
          const d=daysUntil(law.deadline);
          const urg=d!==null&&d<60;
          return(
            <div key={law.id} onClick={()=>onLaw(law)} style={{background:G.card,borderRadius:14,padding:"12px 14px",marginBottom:8,borderLeft:`4px solid ${urg?"#ef4444":G.green}`,boxShadow:"0 2px 10px rgba(0,0,0,.06)",cursor:"pointer",display:"flex",gap:12,alignItems:"center"}}>
              <div style={{width:40,height:40,borderRadius:12,background:law.bg||"#eef2ff",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{law.icon||"⚖️"}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:12,fontWeight:600,color:G.navy,lineHeight:1.35,marginBottom:2}}>{law.title}</div>
                <div style={{fontSize:10,color:G.muted}}>{law.sub}</div>
                {urg&&<div style={{fontSize:10,color:"#b91c1c",marginTop:2,fontWeight:600}}>⚠ {d>0?`${d} days left`:"OVERDUE"} — Fine: PKR {(law.penalty||0).toLocaleString()}</div>}
              </div>
              <div style={{fontSize:16,color:G.muted,flexShrink:0}}>›</div>
            </div>
          );
        })}
        {laws.length>4&&<div onClick={()=>onNav("laws")} style={{textAlign:"center",padding:"10px",fontSize:12,color:G.violet,cursor:"pointer",fontWeight:600}}>+{laws.length-4} more laws → tap to see all</div>}

        {/* ── NEWS PREVIEW ── */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",margin:"16px 0 10px"}}>
          <span style={{display:"flex",alignItems:"center",gap:6,fontSize:12,fontWeight:700,color:G.navy}}>
            <span style={{width:7,height:7,borderRadius:"50%",background:G.red,display:"inline-block",animation:"pulse 1.5s infinite"}}/>
            📡 Latest news for you
          </span>
          <span onClick={()=>onNav("news")} style={{fontSize:11,color:G.violet,cursor:"pointer",fontWeight:600}}>News feed →</span>
        </div>
        {/* Horizontal scroll preview */}
        <div style={{display:"flex",gap:10,overflowX:"auto",paddingBottom:6}}>
          {news.slice(0,5).map(n=>(
            <div key={n.id} onClick={()=>onNews(n)} style={{flexShrink:0,width:200,borderRadius:14,overflow:"hidden",cursor:"pointer",boxShadow:"0 4px 16px rgba(0,0,0,.12)"}}>
              <div style={{height:110,background:`url(${n.img}) center/cover`}}/>
              <div style={{padding:"9px 10px",background:G.card}}>
                <div style={{fontSize:9,background:n.catColor,color:"#fff",borderRadius:5,padding:"1px 6px",display:"inline-block",marginBottom:4,fontWeight:700}}>{n.cat}</div>
                <div style={{fontSize:11,fontWeight:600,color:G.navy,lineHeight:1.35,marginBottom:2}}>{n.headline}</div>
                <div style={{fontSize:10,color:G.muted}}>{n.source} · {n.h}h ago</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   INSTAGRAM-STYLE NEWS FEED
───────────────────────────────────────── */
function NewsFeed({biz,onSelect}){
  const[filter,setFilter]=useState("all");
  const applicable=NEWS.filter(n=>matchNews(n,biz));
  const notAppl=NEWS.filter(n=>!matchNews(n,biz));
  const cats=["all",...[...new Set(NEWS.map(n=>n.cat))]];
  const shown=(filter==="all"?applicable:applicable.filter(n=>n.cat===filter));

  return(
    <div style={{height:"100vh",overflowY:"auto",fontFamily:G.body,background:"#000"}}>
      {/* Header */}
      <div style={{background:"#000",padding:"16px 16px 0",position:"sticky",top:0,zIndex:20}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <div style={{fontFamily:G.heading,fontSize:18,color:"#fff"}}>📡 News Feed</div>
          <div style={{fontSize:11,color:"rgba(255,255,255,.4)"}}>🇵🇰 Pakistan</div>
        </div>
        {/* Category pills */}
        <div style={{display:"flex",gap:8,overflowX:"auto",paddingBottom:12}}>
          {cats.map(c=>(
            <button key={c} onClick={()=>setFilter(c)} style={{padding:"6px 14px",borderRadius:20,border:`1px solid ${filter===c?"#fff":"rgba(255,255,255,.2)"}`,background:filter===c?"#fff":"transparent",color:filter===c?"#000":"rgba(255,255,255,.7)",fontSize:11,fontWeight:600,cursor:"pointer",whiteSpace:"nowrap",fontFamily:G.body,flexShrink:0}}>
              {c==="all"?"All":c}
            </button>
          ))}
        </div>
      </div>

      {/* Instagram-style posts */}
      <div style={{paddingBottom:80}}>
        {shown.map((n,i)=>(
          <InstaPost key={n.id} n={n} biz={biz} onClick={()=>onSelect(n)} first={i===0}/>
        ))}

        {/* Not for you section */}
        {notAppl.length>0&&(
          <div style={{margin:"8px 0"}}>
            <div style={{padding:"12px 16px",fontSize:11,color:"rgba(255,255,255,.3)",fontWeight:600,textTransform:"uppercase",letterSpacing:".08em"}}>Not affecting your business</div>
            {notAppl.map(n=>(
              <div key={n.id} style={{background:"#111",margin:"0 0 1px",padding:"14px 16px",display:"flex",gap:12,alignItems:"center"}}>
                <div style={{width:50,height:50,borderRadius:8,background:`url(${n.img}) center/cover`,flexShrink:0,opacity:.4}}/>
                <div style={{opacity:.4}}>
                  <div style={{fontSize:12,fontWeight:600,color:"#fff",marginBottom:2}}>{n.headline}</div>
                  <div style={{fontSize:10,color:"rgba(255,255,255,.5)"}}>{n.source} · Different region or type</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function InstaPost({n,biz,onClick,first}){
  const[liked,setLiked]=useState(false);
  const[likes,setLikes]=useState(n.likes);
  const[expanded,setExpanded]=useState(false);

  const handleLike=e=>{
    e.stopPropagation();
    setLiked(l=>!l);
    setLikes(l=>liked?l-1:l+1);
  };

  return(
    <div style={{background:"#000",marginBottom:2}}>
      {/* Post header */}
      <div style={{padding:"12px 16px",display:"flex",alignItems:"center",gap:10}}>
        <div style={{width:36,height:36,borderRadius:"50%",background:`linear-gradient(135deg,${n.catColor},#000)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,border:"2px solid",borderColor:n.catColor}}>{n.sourceIcon}</div>
        <div style={{flex:1}}>
          <div style={{fontSize:13,fontWeight:600,color:"#fff"}}>{n.source}</div>
          <div style={{fontSize:10,color:"rgba(255,255,255,.45)"}}>{n.h}h ago · Pakistan</div>
        </div>
        <div style={{fontSize:9,background:n.catColor,color:"#fff",padding:"3px 9px",borderRadius:10,fontWeight:700}}>{n.cat}</div>
      </div>

      {/* Full-width image */}
      <div onClick={onClick} style={{width:"100%",aspectRatio:"1/1",background:`url(${n.img}) center/cover`,cursor:"pointer",position:"relative"}}>
        {/* Gradient overlay with headline */}
        <div style={{position:"absolute",bottom:0,left:0,right:0,background:"linear-gradient(transparent,rgba(0,0,0,.85))",padding:"30px 16px 16px"}}>
          <div style={{fontSize:9,background:n.urgency.includes("URGENT")?"#ef4444":"#f59e0b",color:"#fff",borderRadius:6,padding:"2px 8px",display:"inline-block",marginBottom:6,fontWeight:800,letterSpacing:".06em"}}>{n.urgency}</div>
          <div style={{fontFamily:G.heading,fontSize:17,color:"#fff",lineHeight:1.35}}>{n.headline}</div>
        </div>
      </div>

      {/* Action buttons (Instagram style) */}
      <div style={{padding:"10px 16px 4px",display:"flex",gap:14,alignItems:"center"}}>
        <button onClick={handleLike} style={{background:"none",border:"none",cursor:"pointer",padding:0,fontSize:22}}>{liked?"❤️":"🤍"}</button>
        <button onClick={onClick} style={{background:"none",border:"none",cursor:"pointer",padding:0,fontSize:22}}>💬</button>
        <button style={{background:"none",border:"none",cursor:"pointer",padding:0,fontSize:22}}>📤</button>
      </div>

      {/* Likes */}
      <div style={{padding:"2px 16px 6px"}}>
        <span style={{fontSize:12,fontWeight:700,color:"#fff"}}>{likes.toLocaleString()} interested</span>
      </div>

      {/* Stats row */}
      <div style={{padding:"6px 16px",display:"flex",gap:8}}>
        {n.stats.map((s,i)=>(
          <div key={i} style={{background:"rgba(255,255,255,.08)",borderRadius:8,padding:"6px 10px",flex:1,textAlign:"center"}}>
            <div style={{fontSize:13,fontWeight:700,color:n.catColor}}>{s.n}</div>
            <div style={{fontSize:9,color:"rgba(255,255,255,.5)",marginTop:1}}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Caption */}
      <div style={{padding:"6px 16px 10px"}}>
        <span style={{fontSize:12,color:"#fff",fontWeight:600}}>{n.source} </span>
        <span style={{fontSize:12,color:"rgba(255,255,255,.7)",lineHeight:1.6}}>
          {expanded?n.caption:n.caption.slice(0,90)+"…"}
          {!expanded&&<span onClick={()=>setExpanded(true)} style={{color:"rgba(255,255,255,.4)",cursor:"pointer"}}> more</span>}
        </span>
      </div>

      {/* Action for this business */}
      <div onClick={onClick} style={{margin:"0 16px 14px",background:"rgba(255,255,255,.07)",borderRadius:12,padding:"10px 13px",cursor:"pointer",border:`1px solid ${n.catColor}30`}}>
        <div style={{fontSize:9,color:"rgba(255,255,255,.4)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:4}}>What to do — {biz.name}</div>
        <div style={{fontSize:12,color:"#fff",lineHeight:1.6}}>{n.action}</div>
        <div style={{fontSize:10,color:n.catColor,marginTop:6,fontWeight:600}}>Tap to read full article →</div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   NEWS DETAIL
───────────────────────────────────────── */
function NewsDetail({news:n,biz,onBack}){
  return(
    <div style={{height:"100vh",overflowY:"auto",fontFamily:G.body,background:"#000"}}>
      {/* Full image header */}
      <div style={{height:280,background:`url(${n.img}) center/cover`,position:"relative"}}>
        <div style={{position:"absolute",inset:0,background:"linear-gradient(transparent 40%,#000)"}}/>
        <button onClick={onBack} style={{position:"absolute",top:16,left:16,background:"rgba(0,0,0,.5)",border:"none",color:"#fff",borderRadius:20,padding:"6px 14px",cursor:"pointer",fontSize:13,fontFamily:G.body}}>← Back</button>
        <div style={{position:"absolute",bottom:16,left:16,right:16}}>
          <div style={{fontSize:9,background:n.catColor,color:"#fff",borderRadius:6,padding:"2px 8px",display:"inline-block",marginBottom:8,fontWeight:800}}>{n.urgency}</div>
          <div style={{fontFamily:G.heading,fontSize:20,color:"#fff",lineHeight:1.35}}>{n.headline}</div>
          <div style={{fontSize:11,color:"rgba(255,255,255,.5)",marginTop:5}}>{n.source} · {n.h}h ago</div>
        </div>
      </div>

      <div style={{padding:"16px 16px 100px",background:"#0a0a0a"}}>
        {/* Stats */}
        <div style={{display:"grid",gridTemplateColumns:`repeat(${n.stats.length},1fr)`,gap:10,marginBottom:16}}>
          {n.stats.map((s,i)=>(
            <div key={i} style={{background:"rgba(255,255,255,.07)",borderRadius:12,padding:"12px",textAlign:"center"}}>
              <div style={{fontSize:18,fontWeight:700,color:n.catColor}}>{s.n}</div>
              <div style={{fontSize:10,color:"rgba(255,255,255,.5)",marginTop:3}}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Full caption */}
        <div style={{fontSize:14,color:"rgba(255,255,255,.8)",lineHeight:1.8,marginBottom:16}}>{n.caption}</div>

        {/* Action card */}
        <div style={{background:"rgba(5,150,105,.15)",border:"1px solid rgba(5,150,105,.3)",borderRadius:14,padding:"16px"}}>
          <div style={{fontSize:12,fontWeight:700,color:"#6ee7b7",marginBottom:8}}>✅ What {biz.name} should do</div>
          <div style={{fontSize:13,color:"#fff",lineHeight:1.75,marginBottom:10}}>{n.action}</div>
          <div style={{display:"inline-block",fontSize:10,background:n.catColor,color:"#fff",borderRadius:8,padding:"4px 12px",fontWeight:700}}>{n.urgency}</div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   LAW BOOK — ALL LAWS like a reference book
───────────────────────────────────────── */
function LawBook({biz,onSelect}){
  const[search,setSearch]=useState("");
  const[cat,setCat]=useState("All");
  const[view,setView]=useState("mine"); // "mine" | "all"
  const cats=["All",...[...new Set(ALL_LAWS.map(l=>l.cat))]];
  const myLaws=ALL_LAWS.filter(l=>matchLaw(l,biz));
  const source=view==="mine"?myLaws:ALL_LAWS;
  const filtered=source.filter(l=>{
    const matchCat=cat==="All"||l.cat===cat;
    const matchSearch=!search||l.title.toLowerCase().includes(search.toLowerCase())||l.summary.toLowerCase().includes(search.toLowerCase());
    return matchCat&&matchSearch;
  });

  return(
    <div style={{height:"100vh",display:"flex",flexDirection:"column",fontFamily:G.body}}>
      {/* Header */}
      <div style={{background:`linear-gradient(135deg,${G.pk},#0a3d1f)`,padding:"20px 16px 16px",flexShrink:0}}>
        <div style={{fontFamily:G.heading,fontSize:20,color:"#fff",marginBottom:4}}>📚 Pakistan Law Book</div>
        <div style={{fontSize:11,color:"rgba(255,255,255,.45)",marginBottom:14}}>{ALL_LAWS.length} laws · all categories · tap any to read in full</div>
        {/* Toggle */}
        <div style={{display:"flex",gap:8,marginBottom:12}}>
          {[["mine",`My laws (${myLaws.length})`],["all",`All laws (${ALL_LAWS.length})`]].map(([v,l])=>(
            <button key={v} onClick={()=>setView(v)} style={{padding:"7px 14px",borderRadius:12,border:`1.5px solid ${view===v?"#fff":"rgba(255,255,255,.25)"}`,background:view===v?"rgba(255,255,255,.15)":"transparent",color:"#fff",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:G.body}}>
              {l}
            </button>
          ))}
        </div>
        {/* Search */}
        <div style={{position:"relative"}}>
          <span style={{position:"absolute",left:12,top:"50%",transform:"translateY(-50%)",fontSize:14,color:G.muted}}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search any law…" style={{...IS,paddingLeft:35,background:"rgba(255,255,255,.1)",border:"1px solid rgba(255,255,255,.2)",color:"#fff",fontSize:12}}/>
        </div>
      </div>

      {/* Category tabs */}
      <div style={{display:"flex",gap:6,overflowX:"auto",padding:"10px 16px",background:G.card,borderBottom:`1px solid ${G.border}`,flexShrink:0}}>
        {cats.map(c=>(
          <button key={c} onClick={()=>setCat(c)} style={{padding:"5px 12px",borderRadius:12,border:`1px solid ${cat===c?G.pk:G.border}`,background:cat===c?G.pk:G.card,color:cat===c?"#fff":G.muted,fontSize:11,fontWeight:700,cursor:"pointer",whiteSpace:"nowrap",fontFamily:G.body,flexShrink:0}}>
            {c}
          </button>
        ))}
      </div>

      {/* Scrollable law list */}
      <div style={{flex:1,overflowY:"auto",padding:"12px 16px 20px"}}>
        {filtered.length===0&&(
          <div style={{textAlign:"center",padding:"40px 20px",color:G.muted}}>
            <div style={{fontSize:32,marginBottom:10}}>🔍</div>
            <div style={{fontSize:13}}>No laws found for "{search}"</div>
          </div>
        )}

        {/* Group by category */}
        {cats.filter(c=>c!=="All"&&(cat==="All"||cat===c)).map(category=>{
          const catLaws=filtered.filter(l=>l.cat===category);
          if(!catLaws.length)return null;
          const catColors={Tax:"#1e40af",Labour:"#7c3aed",Operations:"#059669",Licensing:"#d97706","Food Safety":"#dc2626",Medical:"#0891b2",Construction:"#92400e",Education:"#065f46"};
          const catColor=catColors[category]||G.muted;
          return(
            <div key={category} style={{marginBottom:20}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
                <div style={{width:4,height:20,borderRadius:2,background:catColor}}/>
                <span style={{fontSize:12,fontWeight:700,color:G.navy}}>{category}</span>
                <span style={{fontSize:10,color:G.muted}}>({catLaws.length})</span>
              </div>
              {catLaws.map(law=>{
                const isMine=matchLaw(law,biz);
                return(
                  <div key={law.id} onClick={()=>onSelect(law)} style={{background:G.card,borderRadius:14,padding:"13px 14px",marginBottom:8,boxShadow:"0 1px 8px rgba(0,0,0,.06)",cursor:"pointer",borderLeft:`4px solid ${isMine?catColor:"#e2e8f0"}`,opacity:isMine?1:.7}}>
                    <div style={{display:"flex",gap:10,alignItems:"flex-start"}}>
                      <div style={{width:38,height:38,borderRadius:10,background:law.bg||"#f1f5f9",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0}}>{law.icon||"⚖️"}</div>
                      <div style={{flex:1,minWidth:0}}>
                        <div style={{display:"flex",justifyContent:"space-between",gap:6,marginBottom:3}}>
                          <div style={{fontSize:13,fontWeight:600,color:G.navy,lineHeight:1.35}}>{law.title}</div>
                          {isMine&&<span style={{fontSize:9,background:"#d1fae5",color:"#065f46",borderRadius:8,padding:"2px 6px",fontWeight:700,flexShrink:0,alignSelf:"flex-start"}}>Applies</span>}
                        </div>
                        <div style={{fontSize:10,color:catColor,fontWeight:600,marginBottom:3}}>{law.sub}</div>
                        <div style={{fontSize:11,color:G.muted,lineHeight:1.5}}>{law.summary.slice(0,90)}…</div>
                        <div style={{display:"flex",gap:6,marginTop:6,flexWrap:"wrap"}}>
                          {law.badge&&<span style={{fontSize:9,background:law.bg||"#f1f5f9",color:catColor,borderRadius:7,padding:"2px 7px",fontWeight:600,border:`1px solid ${catColor}30`}}>{law.badge}</span>}
                          {law.penalty&&<span style={{fontSize:9,background:"#fee2e2",color:"#b91c1c",borderRadius:7,padding:"2px 7px",fontWeight:600}}>Fine: PKR {law.penalty.toLocaleString()}</span>}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   LAW DETAIL
───────────────────────────────────────── */
function LawDetail({law,biz,onBack}){
  const[tab,setTab]=useState("about");
  const[checks,setChecks]=useState((law.checklist||law.steps||[]).map(()=>false));
  const[copied,setCopied]=useState(false);
  const items=law.checklist||law.steps?.map(t=>({t,u:false}))||[];
  const done=checks.filter(Boolean).length;

  return(
    <div style={{height:"100vh",display:"flex",flexDirection:"column",fontFamily:G.body}}>
      {/* Header */}
      <div style={{background:`linear-gradient(135deg,${law.color||G.pk},${G.night})`,padding:"14px 16px 18px",flexShrink:0}}>
        <button onClick={onBack} style={{background:"rgba(255,255,255,.18)",border:"none",color:"#fff",borderRadius:8,padding:"5px 12px",cursor:"pointer",fontSize:12,marginBottom:10,fontFamily:G.body}}>← Back</button>
        <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
          <div style={{width:46,height:46,borderRadius:14,background:law.bg||"rgba(255,255,255,.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>{law.icon||"⚖️"}</div>
          <div style={{flex:1}}>
            <div style={{fontFamily:G.heading,fontSize:16,color:"#fff",lineHeight:1.3,marginBottom:5}}>{law.title}</div>
            <div style={{fontSize:10,color:"rgba(255,255,255,.6)",marginBottom:6}}>{law.sub}</div>
            <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
              {law.penalty&&<span style={{fontSize:10,background:"rgba(0,0,0,.3)",color:"#fbbf24",borderRadius:7,padding:"2px 9px",fontWeight:700}}>Fine: PKR {law.penalty.toLocaleString()}</span>}
              {law.deadline&&<span style={{fontSize:10,background:"rgba(0,0,0,.25)",color:"#fff",borderRadius:7,padding:"2px 9px"}}>{daysUntil(law.deadline)>0?`${daysUntil(law.deadline)} days left`:"Overdue"}</span>}
            </div>
          </div>
        </div>
        {law.phone&&<div style={{marginTop:10,background:"rgba(255,255,255,.1)",borderRadius:8,padding:"6px 11px",fontSize:11,color:"rgba(255,255,255,.75)"}}>📞 {law.phone}{law.url?`  🌐 ${law.url}`:""}</div>}
      </div>

      {/* Tabs */}
      <div style={{display:"flex",background:G.card,borderBottom:`1px solid ${G.border}`,flexShrink:0}}>
        {[["about","About"],["steps","Steps"],["letter","Letter"]].map(([id,lbl])=>(
          <button key={id} onClick={()=>setTab(id)} style={{flex:1,padding:"12px 4px",border:"none",borderBottom:`3px solid ${tab===id?G.violet:"transparent"}`,background:"transparent",color:tab===id?G.violet:G.muted,fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:G.body}}>
            {lbl}
          </button>
        ))}
      </div>

      {/* Scrollable content */}
      <div style={{flex:1,overflowY:"auto",padding:"16px 16px 30px"}}>
        {tab==="about"&&(
          <div>
            <div style={{background:"#eef2ff",border:"1px solid #c7d2fe",borderRadius:14,padding:14,marginBottom:14,fontSize:13,color:"#1e40af",lineHeight:1.8}}>{law.summary}</div>
            {matchLaw(law,biz)&&(
              <div style={{background:"#f0fdf4",border:"1px solid #bbf7d0",borderRadius:12,padding:"12px 14px",marginBottom:14}}>
                <div style={{fontSize:12,fontWeight:700,color:"#065f46",marginBottom:8}}>✅ Why this applies to {biz.name}</div>
                {[
                  `Your business type applies`,
                  law.provinces.includes("All")?"Federal — applies all Pakistan":`${biz.province} is in scope`,
                  biz.revM>=(law.minRevM||0)?"Revenue threshold met":null,
                  biz.emp>=(law.minEmp||1)?"Employee count qualifies":null,
                ].filter(Boolean).map((r,i)=>(
                  <div key={i} style={{fontSize:12,color:"#065f46",padding:"4px 0",borderBottom:"1px solid #dcfce7",display:"flex",gap:7}}>
                    <span>✓</span>{r}
                  </div>
                ))}
              </div>
            )}
            {law.penalty_detail&&<div style={{background:"#fef9ec",border:"1px solid #fde68a",borderRadius:12,padding:"12px 14px",fontSize:12,color:"#92400e",lineHeight:1.7}}><strong>⚠ Penalty: </strong>{law.penalty_detail}</div>}
          </div>
        )}
        {tab==="steps"&&(
          <div>
            <div style={{background:"#f0fdf4",border:"1px solid #bbf7d0",borderRadius:14,padding:12,marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:7}}>
                <span style={{fontSize:12,fontWeight:700,color:"#065f46"}}>{done} of {items.length} done</span>
                <span style={{fontSize:12,color:G.muted}}>{items.length?Math.round((done/items.length)*100):0}%</span>
              </div>
              <div style={{height:5,background:"#dcfce7",borderRadius:3,overflow:"hidden"}}>
                <div style={{width:`${items.length?(done/items.length)*100:0}%`,height:"100%",background:G.green,borderRadius:3,transition:"width .3s"}}/>
              </div>
            </div>
            <div style={{background:G.card,borderRadius:14,border:`1px solid ${G.border}`,overflow:"hidden"}}>
              {items.map((item,i)=>{
                const t=typeof item==="string"?item:item.t;
                const u=typeof item==="object"&&item.u;
                return(
                  <div key={i} onClick={()=>setChecks(c=>{const n=[...c];n[i]=!n[i];return n;})} style={{display:"flex",gap:12,padding:"13px 14px",borderBottom:i<items.length-1?`1px solid ${G.border}`:"none",cursor:"pointer",background:checks[i]?"#f0fdf4":G.card}}>
                    <div style={{width:22,height:22,borderRadius:6,border:`2px solid ${checks[i]?G.green:G.border}`,background:checks[i]?G.green:G.card,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,marginTop:1}}>
                      {checks[i]&&<span style={{color:"#fff",fontSize:12}}>✓</span>}
                    </div>
                    <span style={{flex:1,fontSize:12,color:checks[i]?G.muted:G.navy,textDecoration:checks[i]?"line-through":"none",lineHeight:1.6}}>{t}</span>
                    {u&&!checks[i]&&<span style={{fontSize:9,background:"#fee2e2",color:"#b91c1c",borderRadius:7,padding:"2px 6px",fontWeight:700,alignSelf:"center"}}>URGENT</span>}
                  </div>
                );
              })}
            </div>
          </div>
        )}
        {tab==="letter"&&(
          <div>
            <div style={{background:"#fefce8",border:"1px solid #fde68a",borderRadius:12,padding:12,marginBottom:12,fontSize:12,color:"#92400e"}}>
              💡 Pre-filled with your profile. Replace [BRACKETS] with actual information.
            </div>
            {law.letter?(
              <>
                <div style={{background:G.card,border:`1px solid ${G.border}`,borderRadius:12,padding:16,marginBottom:12,fontSize:12,color:G.navy,lineHeight:1.85,whiteSpace:"pre-wrap",fontFamily:G.mono}}>{law.letter(biz)}</div>
                <button onClick={()=>{navigator.clipboard.writeText(law.letter(biz));setCopied(true);setTimeout(()=>setCopied(false),2000);}} style={{...BP,background:copied?`linear-gradient(135deg,#0d9488,#10b981)`:`linear-gradient(135deg,${G.indigo},${G.violet})`}}>
                  {copied?"✓ Copied!":"Copy Letter"}
                </button>
              </>
            ):(
              <div style={{textAlign:"center",padding:"30px",color:G.muted,fontSize:13}}>No letter template for this law yet.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   PROFILE
───────────────────────────────────────── */
function ProfileScreen({biz,onUpdate}){
  const[d,setD]=useState({...biz});const[saved,setSaved]=useState(false);
  const upd=(k,v)=>setD(p=>({...p,[k]:v}));
  const toggle=l=>setD(p=>({...p,licences:p.licences.includes(l)?p.licences.filter(x=>x!==l):[...p.licences,l]}));
  const save=()=>{onUpdate({...d,typeLabel:bizLabel(d.type),revLabel:REV_BANDS.find(b=>b.v===d.revM)?.l||"",empLabel:EMP_BANDS.find(b=>b.v===d.emp)?.l||""});setSaved(true);setTimeout(()=>setSaved(false),2200);};
  return(
    <div style={{height:"100vh",display:"flex",flexDirection:"column",fontFamily:G.body}}>
      <div style={{background:"linear-gradient(135deg,#7c2d12,#4c0519)",padding:"20px 16px 22px",flexShrink:0}}>
        <div style={{fontFamily:G.heading,fontSize:20,color:"#fff",marginBottom:2}}>👤 Business Profile</div>
        <div style={{fontSize:11,color:"rgba(255,255,255,.45)"}}>Update to re-filter all laws and news</div>
      </div>
      <div style={{flex:1,overflowY:"auto",padding:"16px 16px 100px"}}>
        <div style={{background:G.card,borderRadius:14,padding:14,border:`1px solid ${G.border}`,marginBottom:12}}>
          <div style={{fontSize:10,fontWeight:700,color:G.muted,textTransform:"uppercase",letterSpacing:".08em",marginBottom:10}}>Current</div>
          {[["Business",biz.name],["Owner",`${biz.ownerName} (${biz.designation})`],["Type",`${bizIcon(biz.type)} ${bizLabel(biz.type)}`],["Location",`${biz.city}, ${biz.province}`],["Revenue",biz.revLabel||"–"],["Employees",biz.empLabel||"–"],["NTN",biz.ntn||"Not registered"],["Licences",biz.licences.length?biz.licences.join(", "):"None"]].map(([k,v])=>(
            <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid #f8fafc",fontSize:12}}>
              <span style={{color:G.muted}}>{k}</span>
              <span style={{color:G.navy,fontWeight:500,textAlign:"right",maxWidth:"65%",fontSize:11}}>{v}</span>
            </div>
          ))}
        </div>
        <div style={{background:G.card,borderRadius:14,padding:16,border:`1px solid ${G.border}`}}>
          <div style={{fontSize:10,fontWeight:700,color:G.muted,textTransform:"uppercase",letterSpacing:".08em",marginBottom:14}}>Edit</div>
          {[{l:"Business name",k:"name"},{l:"Owner name",k:"ownerName"},{l:"Phone",k:"phone"},{l:"NTN",k:"ntn"}].map(f=>(
            <div key={f.k} style={{marginBottom:11}}>
              <label style={{fontSize:12,fontWeight:600,color:G.navy,display:"block",marginBottom:4}}>{f.l}</label>
              <input value={d[f.k]} onChange={e=>upd(f.k,e.target.value)} style={IS}/>
            </div>
          ))}
          {[{l:"Business type",k:"type",opts:BIZ_TYPES.map(t=>({v:t.v,l:`${t.i} ${t.l}`}))},{l:"Province",k:"province",opts:PROVINCES.map(p=>({v:p,l:p}))},{l:"Annual revenue",k:"revM",opts:REV_BANDS.map(b=>({v:b.v,l:b.l}))},{l:"Employees",k:"emp",opts:EMP_BANDS.map(b=>({v:b.v,l:b.l}))}].map(f=>(
            <div key={f.k} style={{marginBottom:11}}>
              <label style={{fontSize:12,fontWeight:600,color:G.navy,display:"block",marginBottom:4}}>{f.l}</label>
              <select value={d[f.k]} onChange={e=>upd(f.k,f.k==="revM"?parseFloat(e.target.value):f.k==="emp"?parseInt(e.target.value):e.target.value)} style={SS}>
                {f.opts.map(o=><option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
          ))}
          <label style={{fontSize:12,fontWeight:600,color:G.navy,display:"block",marginBottom:8}}>Licences you have</label>
          <div style={{display:"flex",flexDirection:"column",gap:5,marginBottom:16}}>
            {LICENCE_TYPES.map(l=>(
              <div key={l} onClick={()=>toggle(l)} style={{display:"flex",alignItems:"center",gap:10,padding:"8px 12px",borderRadius:10,border:`1.5px solid ${d.licences.includes(l)?G.green:G.border}`,background:d.licences.includes(l)?"#f0fdf4":"#fff",cursor:"pointer"}}>
                <div style={{width:16,height:16,borderRadius:4,border:`2px solid ${d.licences.includes(l)?G.green:G.border}`,background:d.licences.includes(l)?G.green:"#fff",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                  {d.licences.includes(l)&&<span style={{color:"#fff",fontSize:10}}>✓</span>}
                </div>
                <span style={{fontSize:12,color:G.navy}}>{l}</span>
              </div>
            ))}
          </div>
          <button onClick={save} style={{...BP,background:saved?`linear-gradient(135deg,#0d9488,#10b981)`:`linear-gradient(135deg,${G.indigo},${G.violet})`}}>
            {saved?"✓ Saved! Dashboard updated.":"Save & Re-scan All Laws"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   BOTTOM NAV
───────────────────────────────────────── */
function BottomNav({active,onNav,urgentCount,newsCount}){
  const tabs=[
    {id:"dash",   icon:"🏠", label:"Home"},
    {id:"news",   icon:"📡", label:"News",  badge:newsCount},
    {id:"laws",   icon:"📚", label:"Laws"},
    {id:"profile",icon:"👤", label:"Profile"},
  ];
  return(
    <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:480,background:G.night,borderTop:"1px solid #1c1c3a",display:"flex",padding:"10px 0 14px",zIndex:100}}>
      {tabs.map(t=>(
        <button key={t.id} onClick={()=>onNav(t.id)} style={{flex:1,background:"transparent",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:4,position:"relative",padding:"2px 0"}}>
          <span style={{fontSize:20}}>{t.icon}</span>
          <span style={{fontSize:10,fontWeight:700,color:active===t.id?"#6ee7b7":"#4b5563",fontFamily:G.body}}>{t.label}</span>
          {(t.badge||0)>0&&<span style={{position:"absolute",top:0,right:"14%",background:G.red,color:"#fff",fontSize:9,fontWeight:800,borderRadius:8,padding:"1px 5px",minWidth:14,textAlign:"center"}}>{t.badge}</span>}
          {active===t.id&&<div style={{position:"absolute",bottom:-14,width:28,height:3,background:"#059669",borderRadius:2}}/>}
        </button>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────
   ROOT
───────────────────────────────────────── */
export default function App(){
  injectFonts();
  const[biz,setBiz]=useState(null);
  const[screen,setScreen]=useState("dash");
  const[selLaw,setSelLaw]=useState(null);
  const[selNews,setSelNews]=useState(null);

  const myLaws=biz?ALL_LAWS.filter(l=>matchLaw(l,biz)):[];
  const myNews=biz?NEWS.filter(n=>matchNews(n,biz)):[];
  const nav=s=>{setSelLaw(null);setSelNews(null);setScreen(s);};
  const inDetail=selLaw||selNews;

  if(!biz)return<Onboarding onDone={b=>{setBiz(b);setScreen("dash");}}/>;

  return(
    <div style={{maxWidth:480,margin:"0 auto",height:"100vh",background:G.surface,position:"relative",fontFamily:G.body,display:"flex",flexDirection:"column"}}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}@keyframes up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}@keyframes pulse{0%,100%{opacity:1}50%{opacity:.35}}*{box-sizing:border-box;margin:0;padding:0}select,input,button{font-family:inherit}`}</style>
      <div style={{flex:1,overflow:"hidden",animation:"up .3s ease"}}>
        {selLaw   ?<LawDetail  law={selLaw}  biz={biz} onBack={()=>setSelLaw(null)}/>:
         selNews  ?<NewsDetail news={selNews} biz={biz} onBack={()=>setSelNews(null)}/>:
         screen==="dash"   ?<Dashboard    biz={biz} laws={myLaws} news={myNews} onNav={nav} onLaw={setSelLaw} onNews={setSelNews}/>:
         screen==="news"   ?<NewsFeed     biz={biz} onSelect={setSelNews}/>:
         screen==="laws"   ?<LawBook      biz={biz} onSelect={setSelLaw}/>:
                            <ProfileScreen biz={biz} onUpdate={b=>{setBiz(b);nav("dash");}}/>}
      </div>
      {!inDetail&&<BottomNav active={screen} onNav={nav} urgentCount={myLaws.filter(l=>{const d=daysUntil(l.deadline);return d!==null&&d<60;}).length} newsCount={myNews.filter(n=>n.mag==="high").length}/>}
    </div>
  );
}