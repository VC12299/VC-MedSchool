import React, { useState } from "react";
import {
  resourceTypes,
  resourceSources,
  createLearningResource,
} from "../data/learningResources";
import "./ResourceUploadCentre.css";

export default function ResourceUploadCentre() {
  const [resources, setResources] = useState([]);
  const [title, setTitle] = useState("");
  const [course, setCourse] = useState("");
  const [topic, setTopic] = useState("");
  const [type, setType] = useState("PDF");
  const [source, setSource] = useState("Founder-uploaded");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!file) {
      setMessage("Please select a learning resource file.");
      return;
    }

    try {
      const resource = createLearningResource({
        title,
        type,
        course,
        topic,
        source,
        originalFile: {
          name: file.name,
          size: file.size,
          mimeType: file.type,
        },
      });

      setResources((previous) => [...previous, resource]);
      setTitle("");
      setCourse("");
      setTopic("");
      setFile(null);
      event.target.reset();
      setMessage("Resource details added successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <section className="resource-centre">
      <div className="resource-heading">
        <span>VC MEDRESOURCES</span>
        <h2>Learning Resource Upload Centre</h2>
        <p>Organise learning materials for courses, topics and subtopics.</p>
      </div>

      <form onSubmit={handleSubmit} className="resource-form">
        <label>Resource title</label>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter resource title"
          required
        />

        <label>Course</label>
        <input
          value={course}
          onChange={(event) => setCourse(event.target.value)}
          placeholder="e.g. Human Anatomy"
          required
        />

        <label>Topic or subtopic</label>
        <input
          value={topic}
          onChange={(event) => setTopic(event.target.value)}
          placeholder="Enter topic"
        />

        <label>Resource type</label>
        <select value={type} onChange={(event) => setType(event.target.value)}>
          {resourceTypes.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <label>Resource source</label>
        <select value={source} onChange={(event) => setSource(event.target.value)}>
          {resourceSources.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>

        <label>Select original file</label>
        <input
          type="file"
          accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx"
          onChange={(event) => setFile(event.target.files[0] || null)}
          required
        />

        <button type="submit">Add Resource</button>
        <p role="status">{message}</p>
      </form>

      <div className="resource-list">
        <h3>Resources added in this session</h3>
        {resources.map((resource) => (
          <article key={resource.id} className="resource-item">
            <h4>{resource.title}</h4>
            <p>{resource.course} · {resource.type}</p>
            <p>File: {resource.originalFile.name}</p>
            <span>{resource.status}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
