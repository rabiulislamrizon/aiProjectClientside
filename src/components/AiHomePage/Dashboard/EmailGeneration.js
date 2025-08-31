import React, { useState } from 'react';
import { Mail, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';

// Email templates with placeholders
const EMAIL_TEMPLATES = [
    {
        subject: "Exciting Opportunity for [CompanyName]",
        body: `Dear [RecipientName],

I hope this email finds you well. I noticed [CompanyName]'s strong presence in the [Niche] industry and I believe we have a unique opportunity to collaborate.

After analyzing your website at [Website], I was impressed by your approach to [SpecificObservation]. Our solution could help you [KeyBenefit].

Would you be open to a brief 15-minute call to explore how we can add value to [CompanyName]?

Best regards,
[YourName]
[YourCompany]`
    },
    {
        subject: "Optimization Insights for [CompanyName]",
        body: `Hi [RecipientName],

I recently reviewed [CompanyName]'s online presence and noticed some potential areas for digital growth.

Your current website (https://[Website]) appears to be using [CMSType] with [OrganicTraffic] monthly visitors. I have some targeted strategies that could help improve your SEO and online visibility.

Would you be interested in a quick consultation to discuss these insights?

Regards,
[YourName]
[YourCompany]`
    }
];

const generatePersonalizedEmail = (lead, template) => {
    return {
        subject: template.subject
            .replace('[CompanyName]', lead.website || 'Your Company')
            .replace('[RecipientName]', lead.personName || 'Valued Partner'),
        body: template.body
            .replace('[RecipientName]', lead.personName || 'Valued Partner')
            .replace('[CompanyName]', lead.website || 'Your Company')
            .replace('[Website]', lead.website || '')
            .replace('[Niche]', lead.Niche || 'industry')
            .replace('[CMSType]', lead.CMSType || 'content management system')
            .replace('[OrganicTraffic]', lead.organicTraffic || '500')
            .replace('[SpecificObservation]', lead.Niche ? `${lead.Niche} operations` : 'business')
            .replace('[KeyBenefit]', lead.Niche ? `enhance your ${lead.Niche} strategy` : 'grow your business')
            .replace('[YourName]', 'Your Name')
            .replace('[YourCompany]', 'Your Company')
    };
};

const EmailGenerationModal = ({ lead, onClose }) => {
    const [selectedTemplate, setSelectedTemplate] = useState(0);
    const [copiedEmail, setCopiedEmail] = useState(false);

    const personalizedEmail = generatePersonalizedEmail(lead, EMAIL_TEMPLATES[selectedTemplate]);

    const handleCopyEmail = () => {
        navigator.clipboard.writeText(
            `Subject: ${personalizedEmail.subject}\n\n${personalizedEmail.body}`
        ).then(() => {
            setCopiedEmail(true);
            toast.success('Email copied to clipboard!');
            setTimeout(() => setCopiedEmail(false), 2000);
        });
    };

    return (
        <div className="modal position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ zIndex: 1050, background: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">Generate Personalized Email</h5>
                        <button type="button" className="btn-close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        <div className="mb-3">
                            <label className="form-label">Select Email Template</label>
                            <select
                                className="form-select"
                                value={selectedTemplate}
                                onChange={(e) => setSelectedTemplate(Number(e.target.value))}
                            >
                                {EMAIL_TEMPLATES.map((template, index) => (
                                    <option key={index} value={index}>
                                        Template {index + 1}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="card">
                            <div className="card-header bg-light d-flex justify-content-between align-items-center">
                                <strong>Subject: {personalizedEmail.subject}</strong>
                                <button
                                    className="btn btn-sm btn-outline-primary"
                                    onClick={handleCopyEmail}
                                >
                                    {copiedEmail ? <Check /> : <Copy />}
                                </button>
                            </div>
                            <div className="card-body">
                                <pre className="text-wrap">{personalizedEmail.body}</pre>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export { generatePersonalizedEmail, EmailGenerationModal };