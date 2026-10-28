import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { LegalDraft } from '../models/LegalDraft';

// --- LEGAL DRAFTS ---
export async function getLegalDrafts(req: AuthRequest, res: Response) {
  try {
    const drafts = await LegalDraft.find({ user: req.user!._id }).sort({ updatedAt: -1 });
    return res.json({ success: true, count: drafts.length, drafts });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function createLegalDraft(req: AuthRequest, res: Response) {
  try {
    const {
      draftTitle,
      issueCategory,
      recipient,
      incidentDate,
      referenceNumber,
      description,
      previousActions,
      desiredResolution,
      checklist,
      draftContent
    } = req.body;

    if (!draftTitle || !issueCategory || !recipient || !description || !draftContent) {
      return res.status(400).json({
        success: false,
        message: 'Draft title, issue category, recipient, description, and draft content are required.'
      });
    }

    const draft = await LegalDraft.create({
      user: req.user!._id,
      draftTitle: draftTitle.trim(),
      issueCategory: issueCategory.trim(),
      recipient: recipient.trim(),
      incidentDate: incidentDate?.trim(),
      referenceNumber: referenceNumber?.trim(),
      description: description.trim(),
      previousActions: previousActions?.trim() || '',
      desiredResolution: desiredResolution?.trim() || '',
      checklist: checklist || [],
      draftContent: draftContent.trim()
    });

    return res.status(201).json({ success: true, draft });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function getLegalDraftById(req: AuthRequest, res: Response) {
  try {
    const draft = await LegalDraft.findOne({ _id: req.params.id, user: req.user!._id });
    if (!draft) {
      return res.status(404).json({ success: false, message: 'Draft not found or unauthorized.' });
    }
    return res.json({ success: true, draft });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateLegalDraft(req: AuthRequest, res: Response) {
  try {
    const draft = await LegalDraft.findOne({ _id: req.params.id, user: req.user!._id });
    if (!draft) {
      return res.status(404).json({ success: false, message: 'Draft not found or unauthorized.' });
    }

    const {
      draftTitle,
      issueCategory,
      recipient,
      incidentDate,
      referenceNumber,
      description,
      previousActions,
      desiredResolution,
      checklist,
      draftContent
    } = req.body;

    if (draftTitle) draft.draftTitle = draftTitle.trim();
    if (issueCategory) draft.issueCategory = issueCategory.trim();
    if (recipient) draft.recipient = recipient.trim();
    if (incidentDate !== undefined) draft.incidentDate = incidentDate.trim();
    if (referenceNumber !== undefined) draft.referenceNumber = referenceNumber.trim();
    if (description) draft.description = description.trim();
    if (previousActions !== undefined) draft.previousActions = previousActions.trim();
    if (desiredResolution !== undefined) draft.desiredResolution = desiredResolution.trim();
    if (checklist !== undefined) draft.checklist = checklist;
    if (draftContent) draft.draftContent = draftContent.trim();

    await draft.save();
    return res.json({ success: true, draft });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function deleteLegalDraft(req: AuthRequest, res: Response) {
  try {
    const draft = await LegalDraft.findOneAndDelete({ _id: req.params.id, user: req.user!._id });
    if (!draft) {
      return res.status(404).json({ success: false, message: 'Draft not found or unauthorized.' });
    }
    return res.json({ success: true, message: 'Legal draft deleted successfully.' });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

// Letter formatting helper
export function generateLetter(req: Request, res: Response) {
  const {
    recipient,
    issueCategory,
    incidentDate,
    referenceNumber,
    description,
    previousActions,
    desiredResolution,
    senderName,
    senderAddress
  } = req.body;

  if (!recipient || !issueCategory || !description) {
    return res.status(400).json({
      success: false,
      message: 'Recipient, issue category, and description are required to generate a letter draft.'
    });
  }

  const currentDate = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const letterText = `DATE: ${currentDate}

FROM:
${senderName || '[Your Full Name]'}
${senderAddress || '[Your Address / Contact Details]'}

TO:
${recipient}
[Designation / Department]
[Company / Authority Address]

SUBJECT: Formal Notice / Grievance Concerning ${issueCategory.toUpperCase()}${referenceNumber ? ` (Ref / Order No: ${referenceNumber})` : ''}

Dear Sir/Madam,

I am writing this formal communication to formally bring to your attention a serious grievance regarding: ${issueCategory}.

1. PARTICULARS OF THE INCIDENT:
Date of Occurrence / Transaction: ${incidentDate || 'As detailed herein'}
Reference / Invoice / Account Number: ${referenceNumber || 'N/A'}

2. FACTUAL SUMMARY:
${description}

3. PREVIOUS ACTIONS UNDERTAKEN:
${previousActions ? previousActions : 'I have previously attempted to reach your customer support/representative desk without receiving a satisfactory or prompt resolution.'}

4. REMEDY AND RELIEF SOUGHT:
In light of the facts stated above, I respectfully request the following relief:
${desiredResolution ? desiredResolution : 'Immediate inspection, refund/replacement, or formal written clarification regarding the grievance within 15 business days.'}

Please consider this correspondence as a formal good-faith attempt to resolve the matter amicably prior to escalating to relevant consumer mediation forums, grievance redressing tribunals, or statutory regulatory bodies.

I look forward to your prompt written acknowledgment and resolution.

Sincerely,

_________________________
${senderName || '[Your Name / Signature]'}
Enclosures: Pertinent invoices, transaction receipts, communication logs.

[LEGAL DISCLAIMER: Generated as a structured draft template via LifeBridge. LifeBridge provides procedural assistance and information, not legal representation.]`;

  return res.json({
    success: true,
    letterText,
    disclaimer: 'This letter draft is generated solely for drafting assistance and does not constitute formal legal representation.'
  });
}

// Comprehensive legal knowledge base & verified authorities
export function getLegalGuidance(req: Request, res: Response) {
  return res.json({
    success: true,
    disclaimer: 'LifeBridge provides general legal guidance and public procedural education. It is not a law firm and does not provide legal representation.',
    categories: [
      {
        id: 'consumer',
        name: 'Consumer Complaints',
        description: 'Understand consumer rights under the Consumer Protection Act, steps for defective goods, deficient service, and unfair trade practices.',
        officialHelpline: 'National Consumer Helpline (NCH): 1915 or 1800-11-4000',
        officialPortal: 'https://consumerhelpline.gov.in/',
        relevantDocuments: ['Invoice / Bill of Purchase', 'Warranty Card', 'Transaction Receipts', 'Written Emails/SMS with Seller'],
        steps: [
          'Step 1: Send a formal written grievance / complaint letter to the service provider giving 15 days notice.',
          'Step 2: Register a grievance on the National Consumer Helpline portal (consumerhelpline.gov.in).',
          'Step 3: If unresolved, file an e-daakhil petition before the District Consumer Disputes Redressal Commission.'
        ]
      },
      {
        id: 'cybercrime',
        name: 'Cybercrime and Online Fraud',
        description: 'Immediate procedural checklist for UPI scams, banking phishing, identity theft, unauthorized transactions, and online harassment.',
        urgentWarning: 'CRITICAL: Never share your OTP, UPI PIN, ATM PIN, CVV, or net-banking passwords with anyone claiming to be a bank official or courier service.',
        officialHelpline: 'National Cyber Crime Helpline: 1930 (Golden Hour Reporting)',
        officialPortal: 'https://cybercrime.gov.in/',
        relevantDocuments: ['Bank Account Statement', 'SMS Alert Screenshots', 'UPI Transaction ID (UTR)', 'Fraudulent Website URLs or Phone Numbers'],
        steps: [
          'Step 1: IMMEDIATELY call your bank to freeze/block the account, debit card, or UPI VPA.',
          'Step 2: Call the national cyber helpline 1930 within the golden hour to flag transaction freeze.',
          'Step 3: Lodge a formal complaint on the official National Cyber Crime Portal (cybercrime.gov.in) with transaction evidence.'
        ]
      },
      {
        id: 'workplace',
        name: 'Salary and Workplace Disputes',
        description: 'Guidance on delayed salaries, non-payment of dues, wrongful termination, unreturned security deposits, and workplace harassment.',
        officialPortal: 'https://samadhan.labour.gov.in/',
        relevantDocuments: ['Employment Contract / Offer Letter', 'Pay Slips & Bank Statements', 'Relieving Letter / Termination Notice', 'Email Records of Work Done'],
        steps: [
          'Step 1: Document all correspondence in writing; send a formal demand letter to HR or Management.',
          'Step 2: Check state-specific labor commissioner grievance redressal mechanisms.',
          'Step 3: In cases of harassment, approach the Internal Complaints Committee (ICC) mandated under the PoSH Act.'
        ]
      },
      {
        id: 'rental',
        name: 'Rental and Housing Issues',
        description: 'Procedures regarding landlord refusal to return security deposit, unlawful eviction threats, arbitrary maintenance hikes, and lack of repairs.',
        relevantDocuments: ['Registered Rental Agreement', 'Security Deposit Bank Transfer Proof', 'Rent Receipts', 'Photos/Videos of Property Condition at Handover'],
        steps: [
          'Step 1: Review the rent agreement notice period and return-of-deposit clauses.',
          'Step 2: Send a structured formal notice requesting refund of deposit less valid itemized deductions within 15 days.',
          'Step 3: Approach the local Rent Authority or Civil Court if amicable resolution fails.'
        ]
      },
      {
        id: 'legal-aid',
        name: 'Legal Aid Finder (NALSA)',
        description: 'Information regarding free legal aid provided to eligible citizens under the Legal Services Authorities Act, 1987.',
        officialPortal: 'https://nalsa.gov.in/',
        officialHelpline: 'NALSA Legal Aid Toll-Free Helpline: 15100',
        eligibilityOverview: 'Free legal aid is available to women, children, members of SC/ST, industrial workmen, persons with disabilities, and low-income individuals subject to state income criteria.',
        steps: [
          'Step 1: Visit the nearest District Legal Services Authority (DLSA) or High Court Legal Services Committee.',
          'Step 2: Submit an application for free legal services along with income/identity proof.',
          'Step 3: An assigned legal aid counsel will be appointed to assist with legal filings.'
        ]
      }
    ]
  });
}
