import { Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { PublicReport } from '../models/PublicReport';
import { SAMPLE_PUBLIC_REPORTS } from '../data/sampleData';

function generateReferenceNumber(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let randomPart = '';
  for (let i = 0; i < 6; i++) {
    randomPart += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `LB-2026-${randomPart}`;
}

// Seed demo public reports if none exist or if any sample report is missing
export async function seedPublicReportsIfEmpty() {
  try {
    for (const sample of SAMPLE_PUBLIC_REPORTS) {
      const exists = await PublicReport.findOne({ referenceNumber: sample.referenceNumber });
      if (!exists) {
        await PublicReport.create(sample);
      }
    }
  } catch (e) {
    console.warn('Could not auto-seed reports:', e);
  }
}

export async function createReport(req: AuthRequest, res: Response) {
  try {
    const {
      category,
      title,
      description,
      area,
      cityDistrict,
      coordinates,
      dateObserved,
      imageUrl,
      visibilitySetting,
      contactPhone,
      contactEmail
    } = req.body;

    if (!category || !title || !description || !area || !cityDistrict) {
      return res.status(400).json({
        success: false,
        message: 'Category, title, description, area, and city/district are required fields.'
      });
    }

    // Generate guaranteed unique reference number
    let referenceNumber = generateReferenceNumber();
    while (await PublicReport.findOne({ referenceNumber })) {
      referenceNumber = generateReferenceNumber();
    }

    const report = await PublicReport.create({
      referenceNumber,
      user: req.user ? req.user._id : undefined,
      category,
      title: title.trim(),
      description: description.trim(),
      area: area.trim(),
      cityDistrict: cityDistrict.trim(),
      coordinates: coordinates || undefined,
      dateObserved: dateObserved ? new Date(dateObserved) : new Date(),
      imageUrl: imageUrl || undefined,
      visibilitySetting: visibilitySetting || 'public',
      contactPhone: contactPhone ? contactPhone.trim() : undefined,
      contactEmail: contactEmail ? contactEmail.trim().toLowerCase() : undefined,
      status: 'Received by LifeBridge',
      statusHistory: [
        {
          status: 'Received by LifeBridge',
          timestamp: new Date(),
          notes: 'Your report has been successfully recorded in the LifeBridge system.'
        }
      ]
    });

    return res.status(201).json({
      success: true,
      message: 'Report submitted successfully.',
      disclaimer: 'Your report has been recorded in the LifeBridge system. This does not mean that it has been submitted to a municipal or government authority.',
      report: {
        id: report._id,
        referenceNumber: report.referenceNumber,
        category: report.category,
        title: report.title,
        description: report.description,
        area: report.area,
        cityDistrict: report.cityDistrict,
        status: report.status,
        dateObserved: report.dateObserved,
        createdAt: report.createdAt
      }
    });
  } catch (error: any) {
    console.error('Report submission error:', error);
    return res.status(500).json({ success: false, message: error.message || 'Failed to submit report.' });
  }
}

export async function getMyReports(req: AuthRequest, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Authentication required.' });
    }

    const { category, status, search, sort = 'newest' } = req.query;
    const filter: any = { user: req.user._id };

    if (category && category !== 'all') {
      filter.category = category;
    }

    if (status && status !== 'all') {
      filter.status = status;
    }

    if (search) {
      const q = String(search);
      filter.$or = [
        { referenceNumber: { $regex: q, $options: 'i' } },
        { title: { $regex: q, $options: 'i' } },
        { area: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } }
      ];
    }

    const sortOrder: any = sort === 'oldest' ? { createdAt: 1 } : { createdAt: -1 };
    const reports = await PublicReport.find(filter).sort(sortOrder);

    return res.json({
      success: true,
      count: reports.length,
      reports
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function getPublicReports(req: Request, res: Response) {
  try {
    await seedPublicReportsIfEmpty();

    const { category, status, search, city } = req.query;
    const filter: any = { visibilitySetting: 'public' };

    if (category && category !== 'all') {
      filter.category = category;
    }

    if (status && status !== 'all') {
      filter.status = status;
    }

    if (city) {
      filter.cityDistrict = { $regex: String(city), $options: 'i' };
    }

    if (search) {
      const q = String(search);
      filter.$or = [
        { referenceNumber: { $regex: q, $options: 'i' } },
        { title: { $regex: q, $options: 'i' } },
        { area: { $regex: q, $options: 'i' } },
        { cityDistrict: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } }
      ];
    }

    // Strictly exclude contactPhone, contactEmail, and user ID to protect private citizen identity
    const reports = await PublicReport.find(filter)
      .select('referenceNumber category title description area cityDistrict coordinates dateObserved status statusHistory createdAt imageUrl')
      .sort({ createdAt: -1 });

    return res.json({
      success: true,
      count: reports.length,
      reports
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function getReportById(req: AuthRequest, res: Response) {
  try {
    const { id } = req.params;
    const isObjectId = id.match(/^[0-9a-fA-F]{24}$/);
    const query = isObjectId ? { _id: id } : { referenceNumber: id };

    const report = await PublicReport.findOne(query);
    if (!report) {
      return res.status(404).json({ success: false, message: 'Report not found.' });
    }

    // Check privacy
    const isOwner = req.user && report.user && report.user.toString() === req.user._id.toString();
    const isAdmin = req.user && req.user.role === 'admin';

    if (report.visibilitySetting === 'private' && !isOwner && !isAdmin) {
      return res.status(403).json({ success: false, message: 'This report is private and access is restricted.' });
    }

    // If owner or admin, include contact details; otherwise sanitize
    if (isOwner || isAdmin) {
      const fullReport = await PublicReport.findOne(query).select('+contactPhone +contactEmail');
      return res.json({ success: true, report: fullReport });
    }

    return res.json({ success: true, report });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export async function updateReportStatus(req: AuthRequest, res: Response) {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const validStatuses = ['Received by LifeBridge', 'Under Review', 'In Progress', 'Resolved'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
      });
    }

    const report = await PublicReport.findById(id);
    if (!report) {
      return res.status(404).json({ success: false, message: 'Report not found.' });
    }

    report.status = status as any;
    report.statusHistory.push({
      status,
      timestamp: new Date(),
      notes: notes || `Status updated to "${status}" (Demonstration Workflow).`
    });

    await report.save();

    return res.json({
      success: true,
      message: `Status updated to ${status}`,
      report
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message });
  }
}
