import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Sparkles, Plus, Trash2, Layout, Sliders, ChevronRight } from 'lucide-react';
import html2pdf from 'html2pdf.js';

const initialResumeData = {
  fullName: 'Alex Mercer',
  jobTitle: 'Senior DevOps & Cloud Architect',
  email: 'alex.mercer@gmail.com',
  phone: '+1 (555) 019-2834',
  github: 'github.com/alexmercer',
  linkedin: 'linkedin.com/in/alexmercer',
  summary: 'Detail-oriented Systems & Cloud Architect with 6+ years of experience automating massive cloud infrastructures, implementing secure CI/CD pipelines, and maintaining high availability across AWS and Kubernetes environments.',
  skills: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'Jenkins CI/CD', 'Go', 'Python', 'Prometheus', 'Linux System Administration'],
  experience: [
    {
      company: 'TechNovus Solutions',
      role: 'Lead Cloud Architect',
      period: '2023 - Present',
      bullets: [
        'Migrated monolithic applications to microservices architecture deployed on Amazon EKS, reducing infrastructure cost by 35%.',
        'Implemented IAC pipelines with Terraform and GitHub Actions to provision multi-region AWS environments.'
      ]
    },
    {
      company: 'DataStream Systems',
      role: 'Senior DevOps Engineer',
      period: '2020 - 2023',
      bullets: [
        'Engineered distributed Jenkins pipelines automating building and testing of 40+ software builds.',
        'Established full observability suite using Prometheus, Grafana, and ELK stack reducing MTTR by 50%.'
      ]
    }
  ],
  education: [
    {
      school: 'University of Washington',
      degree: 'B.S. in Computer Science & Engineering',
      period: '2016 - 2020'
    }
  ]
};

const BuilderPage = () => {
  const [data, setData] = useState(initialResumeData);
  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const previewRef = useRef();

  const handleInputChange = (field, value) => {
    setData({ ...data, [field]: value });
  };

  const handleSkillChange = (index, value) => {
    const updated = [...data.skills];
    updated[index] = value;
    setData({ ...data, skills: updated });
  };

  const addSkill = () => {
    setData({ ...data, skills: [...data.skills, 'New Skill'] });
  };

  const removeSkill = (index) => {
    setData({ ...data, skills: data.skills.filter((_, i) => i !== index) });
  };

  const handleExperienceChange = (index, field, value) => {
    const updated = [...data.experience];
    updated[index][field] = value;
    setData({ ...data, experience: updated });
  };

  const addExperience = () => {
    setData({
      ...data,
      experience: [...data.experience, { company: 'New Company', role: 'Role Name', period: 'Period', bullets: ['Key duty/achievement'] }]
    });
  };

  const removeExperience = (index) => {
    setData({ ...data, experience: data.experience.filter((_, i) => i !== index) });
  };

  const triggerPDFDownload = () => {
    const element = previewRef.current;
    const opt = {
      margin: 0.2,
      filename: `${data.fullName.replace(/\s+/g, '_')}_Resume.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, backgroundColor: '#0f172a' },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    html2pdf().from(element).set(opt).save();
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 pb-16">
      
      {/* Editor Panel */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">AI Resume Builder</h1>
            <p className="text-slate-400">Configure your profile details below. Changes reflect live on the console preview.</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedTemplate('modern')}
              className={`p-2 rounded-lg border text-xs font-semibold ${selectedTemplate === 'modern' ? 'bg-primary/20 text-primary border-primary' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
            >
              Modern
            </button>
            <button
              onClick={() => setSelectedTemplate('minimal')}
              className={`p-2 rounded-lg border text-xs font-semibold ${selectedTemplate === 'minimal' ? 'bg-primary/20 text-primary border-primary' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
            >
              Minimal
            </button>
            <button
              onClick={() => setSelectedTemplate('executive')}
              className={`p-2 rounded-lg border text-xs font-semibold ${selectedTemplate === 'executive' ? 'bg-primary/20 text-primary border-primary' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
            >
              Executive
            </button>
          </div>
        </div>

        <div className="glass-card p-6 space-y-6">
          <h2 className="text-xl font-semibold border-b border-glass-border pb-3 flex items-center gap-2">
            <Layout size={18} className="text-primary" /> Personal Identity details
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Full Name</label>
              <input
                type="text"
                value={data.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                className="w-full glass-input"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Job Title</label>
              <input
                type="text"
                value={data.jobTitle}
                onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                className="w-full glass-input"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Email</label>
              <input
                type="email"
                value={data.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full glass-input"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Phone</label>
              <input
                type="text"
                value={data.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="w-full glass-input"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase mb-2">Executive Summary</label>
            <textarea
              value={data.summary}
              onChange={(e) => handleInputChange('summary', e.target.value)}
              rows="3"
              className="w-full glass-input"
            />
          </div>
        </div>

        {/* Skills Section */}
        <div className="glass-card p-6">
          <div className="flex justify-between items-center border-b border-glass-border pb-3 mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Sliders size={18} className="text-secondary" /> Keywords & Core Skills
            </h2>
            <button onClick={addSkill} className="text-xs text-primary flex items-center gap-1 hover:underline">
              <Plus size={14} /> Add Keyword
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {data.skills.map((skill, idx) => (
              <div key={idx} className="relative flex items-center">
                <input
                  type="text"
                  value={skill}
                  onChange={(e) => handleSkillChange(idx, e.target.value)}
                  className="w-full bg-slate-800/40 border border-slate-700/80 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-primary pr-8"
                />
                <button
                  onClick={() => removeSkill(idx)}
                  className="absolute right-2 text-slate-500 hover:text-red-400"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Professional Experience Section */}
        <div className="glass-card p-6 space-y-4">
          <div className="flex justify-between items-center border-b border-glass-border pb-3">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Sparkles size={18} className="text-accent" /> Professional Experience
            </h2>
            <button onClick={addExperience} className="text-xs text-primary flex items-center gap-1 hover:underline">
              <Plus size={14} /> Add Entry
            </button>
          </div>

          {data.experience.map((exp, idx) => (
            <div key={idx} className="p-4 bg-slate-900/40 border border-slate-800 rounded-xl space-y-3 relative">
              <button
                onClick={() => removeExperience(idx)}
                className="absolute top-4 right-4 text-slate-500 hover:text-red-400"
              >
                <Trash2 size={16} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">Company</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => handleExperienceChange(idx, 'company', e.target.value)}
                    className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">Role</label>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => handleExperienceChange(idx, 'role', e.target.value)}
                    className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-1.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-500 block mb-1">Period</label>
                  <input
                    type="text"
                    value={exp.period}
                    onChange={(e) => handleExperienceChange(idx, 'period', e.target.value)}
                    className="w-full bg-slate-800/60 border border-slate-700 rounded-lg px-3 py-1.5 text-sm"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Preview Panel */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-white tracking-wider flex items-center gap-2">
            Console Live Preview
          </h2>
          <button onClick={triggerPDFDownload} className="btn-primary py-2 px-4 text-sm flex items-center gap-2">
            <Download size={16} /> Export PDF
          </button>
        </div>

        {/* Outer container rendering the templates */}
        <div className="bg-slate-900/60 p-4 border border-glass-border rounded-2xl overflow-x-auto">
          <div
            ref={previewRef}
            className={`w-[600px] mx-auto min-h-[750px] p-8 shadow-2xl transition-all duration-300 ${
              selectedTemplate === 'modern' ? 'bg-[#0f172a] text-slate-200 border border-cyan-500/25 font-sans' :
              selectedTemplate === 'minimal' ? 'bg-white text-slate-800 font-serif border border-slate-200' :
              'bg-[#1e293b] text-slate-100 font-sans border-t-8 border-purple-500'
            }`}
          >
            {/* Template 1: Modern Cloud Architect Style */}
            {selectedTemplate === 'modern' && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-extrabold text-cyan-400 tracking-wide uppercase">{data.fullName}</h1>
                  <p className="text-md text-slate-400 font-semibold">{data.jobTitle}</p>
                  <div className="flex gap-4 text-xs text-slate-500 mt-2 font-mono">
                    <span>{data.email}</span>
                    <span>{data.phone}</span>
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-4">
                  <h3 className="text-xs uppercase text-cyan-400 font-bold tracking-wider mb-2 font-mono">// Executive Profile</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{data.summary}</p>
                </div>

                <div className="border-t border-slate-800 pt-4">
                  <h3 className="text-xs uppercase text-cyan-400 font-bold tracking-wider mb-3 font-mono">// Stack Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {data.skills.map((skill, idx) => (
                      <span key={idx} className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs px-2.5 py-0.5 rounded-full font-mono">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-4">
                  <h3 className="text-xs uppercase text-cyan-400 font-bold tracking-wider mb-4 font-mono">// Professional Production Logs</h3>
                  <div className="space-y-4">
                    {data.experience.map((exp, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between items-baseline">
                          <h4 className="text-sm font-semibold text-slate-100">{exp.role} @ <span className="text-cyan-400/90">{exp.company}</span></h4>
                          <span className="text-xs text-slate-500 font-mono">{exp.period}</span>
                        </div>
                        <ul className="list-disc list-inside text-xs text-slate-400 space-y-1 pl-1">
                          {exp.bullets?.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Template 2: Minimalist Clean Style */}
            {selectedTemplate === 'minimal' && (
              <div className="space-y-6">
                <div className="text-center">
                  <h1 className="text-3xl font-normal text-slate-900 tracking-tight">{data.fullName}</h1>
                  <p className="text-sm text-slate-500 italic mt-1">{data.jobTitle}</p>
                  <div className="flex justify-center gap-4 text-xs text-slate-400 mt-2">
                    <span>{data.email}</span>
                    <span>•</span>
                    <span>{data.phone}</span>
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <h3 className="text-xs uppercase tracking-wider text-slate-900 font-semibold mb-2">Summary</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{data.summary}</p>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <h3 className="text-xs uppercase tracking-wider text-slate-900 font-semibold mb-2">Technical Skills</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {data.skills.join(', ')}
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-4">
                  <h3 className="text-xs uppercase tracking-wider text-slate-900 font-semibold mb-4">Experience</h3>
                  <div className="space-y-4">
                    {data.experience.map((exp, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between items-baseline">
                          <h4 className="text-sm font-semibold text-slate-800">{exp.role} — {exp.company}</h4>
                          <span className="text-xs text-slate-500">{exp.period}</span>
                        </div>
                        <ul className="list-disc list-inside text-xs text-slate-600 space-y-1 pl-1">
                          {exp.bullets?.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Template 3: Bold / Executive Layout */}
            {selectedTemplate === 'executive' && (
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-3xl font-extrabold text-white tracking-wide">{data.fullName}</h1>
                    <p className="text-sm text-purple-400 font-medium">{data.jobTitle}</p>
                  </div>
                  <div className="text-right text-xs text-slate-400 font-mono space-y-0.5">
                    <div>{data.email}</div>
                    <div>{data.phone}</div>
                  </div>
                </div>

                <div className="bg-slate-800/40 p-4 border-l-2 border-purple-500 rounded-r-lg">
                  <p className="text-xs text-slate-300 italic leading-relaxed">{data.summary}</p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs uppercase font-bold tracking-widest text-purple-400 border-b border-slate-800 pb-1">Primary Skillsets</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {data.skills.map((skill, idx) => (
                      <span key={idx} className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs uppercase font-bold tracking-widest text-purple-400 border-b border-slate-800 pb-1">Work History</h3>
                  <div className="space-y-4">
                    {data.experience.map((exp, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between items-baseline">
                          <h4 className="text-sm font-bold text-slate-200">{exp.role} <span className="font-normal text-slate-400">at {exp.company}</span></h4>
                          <span className="text-xs text-purple-400/90 font-mono">{exp.period}</span>
                        </div>
                        <ul className="list-disc list-inside text-xs text-slate-400 space-y-1 pl-1">
                          {exp.bullets?.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

    </div>
  );
};

export default BuilderPage;
