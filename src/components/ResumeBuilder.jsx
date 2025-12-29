import { useState, useEffect, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function ResumeBuilder({ resumeId, onBack }) {
  const [resumeData, setResumeData] = useState({
    personal: {
      jobTarget: '',
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      linkedin: '',
      country: 'United States',
      city: 'San Francisco',
      postalCode: '94105',
    },
    profile: '',
    skills: [],
    education: [],
    experience: [],
    projects: [],
    certifications: [],
    languages: [],
    hobbies: '',
  });

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const resumeRef = useRef(null);

  useEffect(() => {
    if (resumeId === null || resumeId === undefined) {
      // Default data
      setResumeData({
        personal: {
          jobTarget: '',
          firstName: 'Full',
          lastName: 'Name',
          email: 'yourname@email.com',
          phone: '+92 301 XXXXXXX',
          linkedin: 'Linkedin / Website',
          country: 'City (State), Country',
          city: '',
          postalCode: '',
        },
        profile: 'To obtain an entry-level position in the business industry where I can utilize my skills and knowledge to contribute to the growth and success of the company.',
        skills: [
          { category: 'Digital marketing', items: 'SM Management' },
          { category: '', items: 'Communication' },
          { category: '', items: 'Teamwork & Collaboration' },
          { category: '', items: 'Adaptability' },
          { category: '', items: 'Problem-solving' },
          { category: '', items: 'Time management' },
          { category: '', items: 'Organization' },
          { category: '', items: 'Attention-to-detail' },
          { category: 'Leadership', items: 'Microsoft Office' },
          { category: '', items: 'Google Suite' },
          { category: '', items: 'Notion' },
          { category: '', items: 'CRM systems' },
          { category: '', items: 'Asana & Trello' },
          { category: '', items: 'Mailchimp' },
          { category: '', items: 'Canva Design tool' },
          { category: '', items: 'Photoshop' },
        ],
        education: [
          {
            degree: "Bachelor's of Arts in Business Studies",
            school: 'University Name, City, CGPA (optional)',
            date: '(Start date) - (End date)',
            bullets: [
              'Conducted final semester research project in a group of four on "The Impact of Mobile Technologies on Consumer Buying Behavior in eCommerce."',
              'Researched and proposed an idea called "Recylo - Your own City Cleaning App" to solve Karachi\'s litter problem as a part of our project management course project.',
            ]
          },
          {
            degree: 'Pre-Engineering',
            school: 'High School, City (Country) - 78%, A Grade',
            date: '(Start date) - (End date)',
            bullets: [
              'Elected by classmates to become a class representative to assist teachers and enhance student\'s experience.',
              'Organized, co-led and managed a team of 10 players for a cricket match.',
            ]
          }
        ],
        experience: [
          {
            title: 'Role - Project name',
            subtitle: '(month) (year) - City, Country',
            bullets: ['Collaborated with developer to lead the redesign of their project management tool, resulting a increase in overall user engagement, satisfaction and a timely delivery.']
          },
          {
            title: 'Role - Project name',
            subtitle: '(month) (year) - City, Country',
            bullets: ['Led user research efforts and helped the team conduct surveys using Google Forms to understand problems and needs of users, resulting a 25% decrease in the project cost.']
          },
          {
            title: 'Volunteer - activity',
            subtitle: '(month) (year) - City, Country',
            bullets: ['Volunteered as a mentor for a local coding bootcamp, helping 10+ students to learn web development and enhancing their technical skills.']
          }
        ],
        projects: [],
        certifications: ['Become a Product Manager (04/2021)', 'Design Thinking: Understanding the Process (03/2021)'],
        languages: ['Sindhi (Native)', 'Urdu (Native)', 'English (Fluent)'],
        hobbies: 'Entrepreneurship & Startups, IT & Tech, Marketing, Product Development, No-Code, Arts & Design, Music, Traveling, Reading, Gaming, Community Building',
      });
      setLoading(false);
    } else {
      fetch(`http://localhost:3001/resumes/${resumeId}`)
        .then(res => res.json())
        .then(data => {
          setResumeData(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [resumeId]);

  const updatePersonal = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
  };

  const updateField = (field, value) => {
    setResumeData(prev => ({ ...prev, [field]: value }));
  };

  // Skills handlers
  const addSkill = () => {
    setResumeData(prev => ({
      ...prev,
      skills: [...prev.skills, { category: '', items: '' }]
    }));
  };

  const updateSkill = (index, field, value) => {
    setResumeData(prev => {
      const newSkills = [...prev.skills];
      newSkills[index][field] = value;
      return { ...prev, skills: newSkills };
    });
  };

  const removeSkill = (index) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index)
    }));
  };

  // Education handlers
  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, { degree: '', school: '', date: '', bullets: [''] }]
    }));
  };

  const updateEducation = (index, field, value) => {
    setResumeData(prev => {
      const newEdu = [...prev.education];
      newEdu[index][field] = value;
      return { ...prev, education: newEdu };
    });
  };

  const addEducationBullet = (eduIndex) => {
    setResumeData(prev => {
      const newEdu = [...prev.education];
      newEdu[eduIndex].bullets.push('');
      return { ...prev, education: newEdu };
    });
  };

  const updateEducationBullet = (eduIndex, bulletIndex, value) => {
    setResumeData(prev => {
      const newEdu = [...prev.education];
      newEdu[eduIndex].bullets[bulletIndex] = value;
      return { ...prev, education: newEdu };
    });
  };

  const removeEducationBullet = (eduIndex, bulletIndex) => {
    setResumeData(prev => {
      const newEdu = [...prev.education];
      newEdu[eduIndex].bullets = newEdu[eduIndex].bullets.filter((_, i) => i !== bulletIndex);
      return { ...prev, education: newEdu };
    });
  };

  const removeEducation = (index) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const completeness = (resumeData.personal.jobTarget ? 10 : 0) +
    (resumeData.personal.firstName && resumeData.personal.lastName ? 10 : 0) +
    (resumeData.personal.email ? 10 : 0) +
    (resumeData.personal.phone ? 10 : 0) +
    (resumeData.profile ? 15 : 0) +
    (resumeData.skills.length > 0 ? 20 : 0) +
    (resumeData.experience.length > 0 ? 15 : 0) +
    (resumeData.education.length > 0 ? 15 : 0);

  const handleSave = () => {
    const method = resumeId ? 'PUT' : 'POST';
    const url = resumeId ? `http://localhost:3001/resumes/${resumeId}` : 'http://localhost:3001/resumes';
    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(resumeData),
    })
      .then(() => {
        setMessage('Resume saved successfully!');
        setTimeout(() => setMessage(''), 4000);
      })
      .catch(() => setMessage('Error saving resume.'));
  };

  const handleDownloadPDF = () => {
    if (!resumeRef.current || isGeneratingPDF) return;
    setIsGeneratingPDF(true);
    setMessage('Generating PDF... Please wait.');

    setTimeout(() => {
      const resumeElement = resumeRef.current;
      if (!resumeElement) {
        setMessage('Error: Resume element not found');
        setIsGeneratingPDF(false);
        return;
      }

      const originalBoxShadow = resumeElement.style.boxShadow;
      const originalMaxWidth = resumeElement.style.maxWidth;
      const originalMargin = resumeElement.style.margin;

      resumeElement.style.boxShadow = 'none';
      resumeElement.style.maxWidth = '100%';
      resumeElement.style.margin = '0';

      const options = {
        scale: 3,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: '#ffffff',
        width: resumeElement.scrollWidth,
        height: resumeElement.scrollHeight,
        windowWidth: resumeElement.scrollWidth,
        windowHeight: resumeElement.scrollHeight,
        onclone: (clonedDoc) => {
          const clonedResume = clonedDoc.getElementById('resume-content');
          if (clonedResume) {
            clonedResume.style.boxShadow = 'none';
            clonedResume.style.maxWidth = '100%';
            clonedResume.style.margin = '0';
            clonedResume.style.width = '100%';
            clonedDoc.querySelectorAll('*').forEach(el => {
              el.style.boxShadow = 'none';
              el.style.transform = 'none';
              el.style.transition = 'none';
              el.style.animation = 'none';
            });
          }
        }
      };

      html2canvas(resumeElement, options)
        .then((canvas) => {
          resumeElement.style.boxShadow = originalBoxShadow;
          resumeElement.style.maxWidth = originalMaxWidth;
          resumeElement.style.margin = originalMargin;

          const imgData = canvas.toDataURL('image/png', 1.0);
          const pdf = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4',
            compress: true
          });

          const pageWidth = pdf.internal.pageSize.getWidth();
          const pageHeight = pdf.internal.pageSize.getHeight();
          const imgWidth = pageWidth - 20;
          const imgHeight = (canvas.height * imgWidth) / canvas.width;

          pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);

          let heightLeft = imgHeight;
          let position = 0;
          let pageCount = 1;

          while (heightLeft >= pageHeight - 20) {
            position = heightLeft - (pageHeight - 20);
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 10, -position, imgWidth, imgHeight);
            heightLeft -= (pageHeight - 20);
            pageCount++;
          }

          const firstName = resumeData.personal.firstName || 'resume';
          const lastName = resumeData.personal.lastName || '';
          const filename = `${firstName}_${lastName}_Resume.pdf`.replace(/\s+/g, '_').replace(/__/g, '_');

          pdf.save(filename);
          setMessage(`PDF downloaded successfully! (${pageCount} page${pageCount > 1 ? 's' : ''})`);
          setIsGeneratingPDF(false);
          setTimeout(() => setMessage(''), 5000);
        })
        .catch((error) => {
          console.error('Error generating PDF:', error);
          setMessage(`Error generating PDF: ${error.message}`);
          setIsGeneratingPDF(false);
          if (resumeElement) {
            resumeElement.style.boxShadow = originalBoxShadow;
            resumeElement.style.maxWidth = originalMaxWidth;
            resumeElement.style.margin = originalMargin;
          }
        });
    }, 500);
  };

  if (loading) return <div className="h-screen flex items-center justify-center text-xl text-gray-600">Loading resume...</div>;

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <h1 className="text-2xl font-bold text-gray-800">AI Resume Builder {resumeId ? '> Edit' : '> Create New'}</h1>
          <select className="border border-gray-300 rounded-lg px-4 py-2 text-sm bg-white">
            <option>English</option>
          </select>
        </div>
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">Edit</button>
          <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">Customize</button>
          <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">AI Review</button>
          <button onClick={handleDownloadPDF} disabled={isGeneratingPDF} className={`px-6 py-2 text-sm font-medium text-white rounded-lg flex items-center gap-2 ${isGeneratingPDF ? 'bg-orange-400 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600'}`}>
            {isGeneratingPDF ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download PDF
              </>
            )}
          </button>
        </div>
      </header>

      <div className="bg-white px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-gray-600">Resume completeness</span>
          <span className="font-semibold text-green-600">{completeness}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div className="bg-green-500 h-full rounded-full transition-all duration-500" style={{ width: `${completeness}%` }} />
        </div>
        <div className="mt-3 flex gap-4 text-sm text-gray-600">
          <span>• Write your profile summary</span>
          <span>• Add employment history +25</span>
          <span>• Add job title +10</span>
          <span>• Add skills +4</span>
          <span>• Add education +15</span>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-96 bg-white border-r border-gray-200 overflow-y-auto p-8 space-y-10">
          {/* Personal Details */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Personal details</h2>
            <input type="text" placeholder="Job Target e.g. Senior Product Designer" value={resumeData.personal.jobTarget} onChange={(e) => updatePersonal('jobTarget', e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-5 focus:outline-none focus:border-orange-500" />
            <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl p-10 text-center text-gray-500 text-sm mb-6">
              Photo upload disabled<br />
              <span className="text-xs">This template doesn't support photo upload</span>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <input placeholder="First Name" value={resumeData.personal.firstName} onChange={(e) => updatePersonal('firstName', e.target.value)} className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500" />
              <input placeholder="Last Name" value={resumeData.personal.lastName} onChange={(e) => updatePersonal('lastName', e.target.value)} className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500" />
            </div>
            <input type="email" placeholder="Email" value={resumeData.personal.email} onChange={(e) => updatePersonal('email', e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:border-orange-500" />
            <input type="tel" placeholder="Phone" value={resumeData.personal.phone} onChange={(e) => updatePersonal('phone', e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:border-orange-500" />
            <input type="text" placeholder="LinkedIn URL" value={resumeData.personal.linkedin} onChange={(e) => updatePersonal('linkedin', e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:border-orange-500" />
            <input type="text" placeholder="Country" value={resumeData.personal.country} onChange={(e) => updatePersonal('country', e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:border-orange-500" />
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="City" value={resumeData.personal.city} onChange={(e) => updatePersonal('city', e.target.value)} className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500" />
              <input type="text" placeholder="Postal Code" value={resumeData.personal.postalCode} onChange={(e) => updatePersonal('postalCode', e.target.value)} className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-orange-500" />
            </div>
          </div>

          {/* Profile Summary */}
          <div>
            <h2 className="text-lg font-semibold mb-4">Profile Summary</h2>
            <textarea rows={6} value={resumeData.profile} onChange={(e) => updateField('profile', e.target.value)} placeholder="Write your profile summary..." className="w-full border border-gray-300 rounded-lg px-4 py-3 resize-none focus:outline-none focus:border-orange-500" />
          </div>

          {/* Skills Section */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Skills & Tools</h2>
              <button onClick={addSkill} className=" text-sm font-medium hover:underline">+ Add Skill</button>
            </div>
            {resumeData.skills.map((skill, index) => (
              <div key={index} className="mb-4 p-4 border border-gray-200 rounded-lg relative">
                <button onClick={() => removeSkill(index)} className="absolute top-2 right-2 text-red-500 text-sm hover:text-red-700">✕</button>
                <input
                  type="text"
                  placeholder="Category (optional)"
                  value={skill.category}
                  onChange={(e) => updateSkill(index, 'category', e.target.value)}
                  className="w-full mb-2 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                />
                <input
                  type="text"
                  placeholder="Skill / Tool"
                  value={skill.items}
                  onChange={(e) => updateSkill(index, 'items', e.target.value)}
                  className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                />
              </div>
            ))}
          </div>

          {/* Education Section */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">Education</h2>
              <button onClick={addEducation} className=" text-sm font-medium hover:underline">+ Add Education</button>
            </div>
            {resumeData.education.map((edu, index) => (
              <div key={index} className="mb-6 p-4 border border-gray-200 rounded-lg relative">
                <button onClick={() => removeEducation(index)} className="absolute top-2 right-2 text-red-500 text-sm hover:text-red-700">✕</button>
                <input
                  type="text"
                  placeholder="Degree"
                  value={edu.degree}
                  onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                  className="w-full mb-2 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                />
                <input
                  type="text"
                  placeholder="School / University"
                  value={edu.school}
                  onChange={(e) => updateEducation(index, 'school', e.target.value)}
                  className="w-full mb-2 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                />
                <input
                  type="text"
                  placeholder="Dates (e.g. 2018 - 2022)"
                  value={edu.date}
                  onChange={(e) => updateEducation(index, 'date', e.target.value)}
                  className="w-full mb-3 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                />
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-600">Bullet points</span>
                    <button onClick={() => addEducationBullet(index)} className=" text-xs hover:underline">+ Add bullet</button>
                  </div>
                  {edu.bullets.map((bullet, bIndex) => (
                    <div key={bIndex} className="flex gap-2">
                      <input
                        type="text"
                        value={bullet}
                        onChange={(e) => updateEducationBullet(index, bIndex, e.target.value)}
                        placeholder="Describe achievement or responsibility"
                        className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
                      />
                      <button onClick={() => removeEducationBullet(index, bIndex)} className="text-red-500 hover:text-red-700">✕</button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <button onClick={handleSave} className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 rounded-lg transition">
              Save Resume
            </button>
            <button onClick={onBack} className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 rounded-lg transition">
              ← Back to Dashboard
            </button>
            {message && (
              <p className={`text-center font-medium ${message.includes('success') || message.includes('Generating') ? 'text-green-600' : 'text-red-600'}`}>
                {message}
              </p>
            )}
          </div>
        </aside>

        <main className="flex-1 bg-gray-100 overflow-y-auto p-12">
          <div ref={resumeRef} id="resume-content" className="max-w-4xl mx-auto bg-white shadow-2xl rounded-lg overflow-hidden">
            <div className="bg-orange-500 text-white py-12 px-12">
              <h1 className="text-5xl font-bold text-center mb-4">
                {resumeData.personal.firstName} {resumeData.personal.lastName}
              </h1>
              <div className="text-center text-lg space-y-2">
                <div>{resumeData.personal.phone} • {resumeData.personal.email} • {resumeData.personal.linkedin}</div>
                <div>{resumeData.personal.city && `${resumeData.personal.city}, `}{resumeData.personal.country}</div>
              </div>
            </div>

            <div className="p-12 grid grid-cols-3 gap-12">
              <div className="space-y-10">
                <div>
                  <h2 className="text-2xl font-bold">Profile</h2>
                  <p className="text-gray-700 text-sm leading-relaxed">{resumeData.profile}</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold">Skills & Tools</h2>
                  <div className="space-y-1 text-sm">
                    {resumeData.skills.map((s, i) => (
                      <div key={i}>
                        {s.category && <p className="font-semibold text-gray-800">{s.category}</p>}
                        <p className="text-gray-600">{s.items}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold">Hobbies & Interests</h2>
                  <p className="text-sm text-gray-700">{resumeData.hobbies}</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold">Certifications</h2>
                  <ul className="text-sm text-gray-700 space-y-1 list-disc pl-5">
                    {resumeData.certifications.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </div>

                <div>
                  <h2 className="text-2xl font-bold">Languages</h2>
                  <ul className="text-sm text-gray-700 space-y-1 list-disc pl-5">
                    {resumeData.languages.map((l, i) => <li key={i}>{l}</li>)}
                  </ul>
                </div>
              </div>

              <div className="col-span-2 space-y-10">
                <div>
                  <h2 className="text-2xl font-bold  mb-6">Education</h2>
                  {resumeData.education.map((edu, i) => (
                    <div key={i} className={i > 0 ? 'mt-8' : ''}>
                      <p className="font-bold text-gray-800 text-lg">{edu.degree}</p>
                      <p className="text-sm text-gray-600 italic">{edu.school} • {edu.date}</p>
                      <ul className="mt-3 space-y-2 text-sm text-gray-700 list-disc pl-6">
                        {edu.bullets.map((b, bi) => <li key={bi}>{b}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>

                {resumeData.experience.length > 0 && (
                  <div className="mt-8">
                    <h2 className="text-2xl font-bold  mb-6">Experience</h2>
                    {resumeData.experience.map((exp, i) => (
                      <div key={i} className="mb-8">
                        <h3 className="text-xl font-bold ">{exp.title}</h3>
                        <p className="text-sm text-gray-600 italic mb-3">{exp.subtitle}</p>
                        <ul className="space-y-2 text-sm text-gray-700 list-disc pl-6">
                          {exp.bullets.map((b, bi) => <li key={bi}>{b}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default ResumeBuilder;