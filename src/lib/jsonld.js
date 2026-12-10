// Google for Jobs: JobPosting structured data for a job that applies on tdc (an imported job's page is the source's).
// Closed jobs get none (Google drops them).
const TYPES = { "Full-time": "FULL_TIME", "Part-time": "PART_TIME", Contract: "CONTRACTOR", Internship: "INTERN", Temporary: "TEMPORARY" };

export function jobPostingJsonLd(job, url) {
  if (!job || job.external || job.status !== "open") return null;
  const data = {
    "@context": "https://schema.org/",
    "@type": "JobPosting",
    title: job.title,
    description: (job.description || job.title).replace(/\n/g, "<br>"),
    identifier: { "@type": "PropertyValue", name: "tdc", value: job.id },
    datePosted: job.postedAt,
    validThrough: job.deadline,
    employmentType: TYPES[job.type] || "OTHER",
    hiringOrganization: { "@type": "Organization", name: job.company?.name || "tdc", ...(job.company?.website ? { sameAs: job.company.website } : {}), ...(job.company?.logo ? { logo: job.company.logo } : {}) },
    directApply: true,
    url,
  };
  if (job.remote) {
    data.jobLocationType = "TELECOMMUTE";
    data.applicantLocationRequirements = { "@type": "Country", name: "Pakistan" };
  } else {
    data.jobLocation = { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: job.city ? job.city[0].toUpperCase() + job.city.slice(1) : job.location, addressCountry: "PK" } };
  }
  if (job.salaryMin > 0 || job.salaryMax > 0) {
    data.baseSalary = { "@type": "MonetaryAmount", currency: job.currency || "PKR", value: { "@type": "QuantitativeValue", ...(job.salaryMin > 0 ? { minValue: job.salaryMin } : {}), ...(job.salaryMax > 0 ? { maxValue: job.salaryMax } : {}), unitText: "MONTH" } };
  }
  return data;
}
