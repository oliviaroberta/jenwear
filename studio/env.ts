/**
 * Reads the Sanity project and dataset for this studio from SANITY_STUDIO_* variables
 * (see studio/.env.example). Fails clearly when they are missing or still TODO placeholders,
 * so the studio can never point at another client's project by accident.
 */
export function getStudioProject() {
  const projectId = process.env.SANITY_STUDIO_PROJECT_ID?.trim() ?? ''
  const dataset = process.env.SANITY_STUDIO_DATASET?.trim() ?? ''

  if (!projectId || projectId.startsWith('TODO')) {
    throw new Error(
      'SANITY_STUDIO_PROJECT_ID is not set. Copy studio/.env.example to studio/.env and add the Jenwear Sanity project ID.',
    )
  }

  if (!dataset || dataset.startsWith('TODO')) {
    throw new Error(
      'SANITY_STUDIO_DATASET is not set. Copy studio/.env.example to studio/.env and add the dataset name.',
    )
  }

  return {projectId, dataset}
}
