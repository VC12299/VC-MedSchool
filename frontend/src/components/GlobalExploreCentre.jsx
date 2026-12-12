import React, { useState } from "react";
import "./GlobalExploreCentre.css";
import ResourceUploadCentre from "./ResourceUploadCentre.jsx";
import { globalCatalogue, searchGlobalCatalogue } from "../data/globalCatalogue";
import { getRelatedProgrammes } from "../data/courseRelationships";
import { courseContent } from "../data/courseContent";

export default function GlobalExploreCentre() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedInstitution, setSelectedInstitution] = useState("");

  const countries = globalCatalogue.countries;
  const institutions = globalCatalogue.institutions;

  const countryInstitutions = institutions.filter(
    (institution) => institution.country === selectedCountry
  );

  const results = searchGlobalCatalogue(searchTerm).filter(
    (item) => selectedType === "All" || item.type === selectedType
  );

  return (
    <section className="global-explore">
      <div className="explore-heading">
        <span>VC MEDSCHOOL · LEARN WITHOUT LIMITS</span>
        <h2>Global Academic Explore Centre</h2>
        <p>Discover programmes and courses across medical and health sciences worldwide.</p>
      </div>

      <input
        type="search"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder="Search programmes, courses and disciplines..."
        aria-label="Search global academic catalogue"
      />

      <div className="explore-filters">
        {["All", "Programme", "Course"].map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setSelectedType(type)}
            aria-pressed={selectedType === type}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="explore-results">
        {searchTerm.trim() ? (
          results.length ? results.map((item) => (
            <article className="explore-card" key={`${item.type}-${item.id}`}>
              <span>{item.type}</span>
              <h3>{item.name}</h3>
              <p>{item.category}</p>
              {item.type === "Course" && getRelatedProgrammes(item.name).length > 0 && (
                <div className="related-programmes">
                  <strong>Related programmes:</strong>
                  <ul>
                    {getRelatedProgrammes(item.name).map((programme) => (
                      <li key={programme}>{programme}</li>
                    ))}
                  </ul>
                </div>
              )}

              {item.type === "Course" && (() => {
                const content = courseContent.find(
                  (course) => course.course.toLowerCase() === item.name.toLowerCase()
                );
                return content ? (
                  <details className="course-topics">
                    <summary>Explore {content.topics.length} topics</summary>
                    {content.topics.map((topic) => (
                      <details key={topic.id} className="topic-item">
                        <summary>{topic.name}</summary>
                        <ul>
                          {topic.subtopics.map((subtopic) => (
                            <li key={subtopic}>{subtopic}</li>
                          ))}
                        </ul>
                        <p>Learning resources: {topic.learningResources.length}</p>
                      </details>
                    ))}
                  </details>
                ) : null;
              })()}
            </article>
          )) : <p>No matching entries found.</p>
        ) : (
          <p>Start searching to explore the international academic catalogue.</p>
        )}
      </div>

      <p className="catalogue-note">
        {globalCatalogue.programmes.length} programmes and {globalCatalogue.courses.length} courses currently registered.
        More verified countries, institutions, topics and learning resources will be added.
      </p>
          <ResourceUploadCentre />
    </section>
  );
}
