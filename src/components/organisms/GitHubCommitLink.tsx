import React from "react"

export default function GitHubCommitLink(
  {
    lastModified,
    gitHubRepositoryUrl,
    hash,
  }: {
    lastModified: Date,
    gitHubRepositoryUrl?: string,
    hash?: string
  },
) {
  const lastModifiedStr = lastModified.toLocaleString()
  const element = gitHubRepositoryUrl && hash
    ? <a href={`${gitHubRepositoryUrl}/commit/${hash}`}>{lastModifiedStr}</a>
    : <span>{lastModifiedStr}</span>
  return <>{element}</>
}
