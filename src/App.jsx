import { useState, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";



function App() {
  const resumeRef = useRef();

  const [data, setData] = useState({
    name: "",
    title: "",
    email: "",
    phone: "",
    summary: "",
    skills: "",
    education: "",
    experiences: [
      { company: "", role: "", duration: "", description: "" },
    ],
  });

  // Handle simple input change
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  // Handle dynamic experience change
  const handleExperienceChange = (index, e) => {
    const updated = [...data.experiences];
    updated[index][e.target.name] = e.target.value;
    setData({ ...data, experiences: updated });
  };

  // Add new experience
  const addExperience = () => {
    setData({
      ...data,
      experiences: [
        ...data.experiences,
        { company: "", role: "", duration: "", description: "" },
      ],
    });
  };

  // Remove experience
  const removeExperience = (index) => {
    const updated = data.experiences.filter((_, i) => i !== index);
    setData({ ...data, experiences: updated });
  };

  // Download PDF
const downloadPDF = async () => {
  const element = resumeRef.current;

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
  });

  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF("p", "mm", "a4");

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);

  pdf.save("resume.pdf");
};



  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
        
        {/* FORM */}
        <div className="bg-white rounded-2xl shadow-xl p-8 overflow-y-auto max-h-[90vh]">
          <h2 className="text-3xl font-bold mb-6">Build Your Resume</h2>

          {/* Basic Info */}
          {["name", "title", "email", "phone", "summary", "skills", "education"].map((field) => (
            <div key={field} className="mb-4">
              <label className="block text-sm font-medium capitalize mb-1">
                {field}
              </label>
              <textarea
                name={field}
                value={data[field]}
                onChange={handleChange}
                rows={field === "summary" ? 3 : 1}
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          ))}

          {/* Dynamic Experience Section */}
          <h3 className="text-xl font-semibold mt-6 mb-3">Experience</h3>

          {data.experiences.map((exp, index) => (
            <div key={index} className="border p-4 rounded-lg mb-4 bg-gray-50">
              
              <input
                type="text"
                name="company"
                placeholder="Company"
                value={exp.company}
                onChange={(e) => handleExperienceChange(index, e)}
                className="w-full mb-2 p-2 border rounded"
              />

              <input
                type="text"
                name="role"
                placeholder="Role"
                value={exp.role}
                onChange={(e) => handleExperienceChange(index, e)}
                className="w-full mb-2 p-2 border rounded"
              />

              <input
                type="text"
                name="duration"
                placeholder="Duration"
                value={exp.duration}
                onChange={(e) => handleExperienceChange(index, e)}
                className="w-full mb-2 p-2 border rounded"
              />

              <textarea
                name="description"
                placeholder="Description"
                value={exp.description}
                onChange={(e) => handleExperienceChange(index, e)}
                className="w-full mb-2 p-2 border rounded"
              />

              {data.experiences.length > 1 && (
                <button
                  onClick={() => removeExperience(index)}
                  className="text-red-500 text-sm"
                >
                  Remove
                </button>
              )}
            </div>
          ))}

          <button
            onClick={addExperience}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
          >
            + Add Experience
          </button>

          <button
            onClick={downloadPDF}
            className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg"
          >
            Download PDF
          </button>
        </div>

        {/* PREVIEW */}
        <div
          ref={resumeRef}
          className="bg-white rounded-2xl shadow-xl p-10"
        >
          <h1 className="text-4xl font-bold">
            {data.name || "Your Name"}
          </h1>
          <p className="text-indigo-600 text-lg mb-4">
            {data.title || "Your Job Title"}
          </p>

          <div className="text-sm text-gray-600 mb-4">
            {data.email && <p>{data.email}</p>}
            {data.phone && <p>{data.phone}</p>}
          </div>

          <Section title="Summary" content={data.summary} />
          <Section title="Skills" content={data.skills} />
          <Section title="Education" content={data.education} />

          {data.experiences.length > 0 && (
            <div className="mt-6">
              <h2 className="text-xl font-semibold mb-3">Experience</h2>
              {data.experiences.map((exp, index) => (
                <div key={index} className="mb-4">
                  <h3 className="font-bold">
                    {exp.role} {exp.company && `- ${exp.company}`}
                  </h3>
                  <p className="text-sm text-gray-500">{exp.duration}</p>
                  <p className="whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ title, content }) {
  if (!content) return null;

  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="whitespace-pre-line">{content}</p>
    </div>
  );
}

export default App;
