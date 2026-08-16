import { createApi } from '@reduxjs/toolkit/query/react'
import { profile } from '../../data/profile'
import { experience, education } from '../../data/experience'
import { projects } from '../../data/projects'
import { skillPillars, skillCategories } from '../../data/skills'
import { certifications, honors } from '../../data/certifications'

const localSource = {
  profile,
  experience,
  education,
  projects,
  skillPillars,
  skillCategories,
  certifications,
  honors,
}

/**
 * Portfolio content currently lives in src/data and is served through this
 * fake base query so components consume it the same way they would a real
 * backend. Swap this for `fetchBaseQuery({ baseUrl: '/api' })` if the content
 * ever moves behind an actual API.
 */
const localBaseQuery =
  () =>
  async ({ resource }) => {
    if (!(resource in localSource)) {
      return { error: { status: 404, data: `Unknown resource: ${resource}` } }
    }
    return { data: localSource[resource] }
  }

export const portfolioApi = createApi({
  reducerPath: 'portfolioApi',
  baseQuery: localBaseQuery(),
  endpoints: (builder) => ({
    getProfile: builder.query({ query: () => ({ resource: 'profile' }) }),
    getExperience: builder.query({ query: () => ({ resource: 'experience' }) }),
    getEducation: builder.query({ query: () => ({ resource: 'education' }) }),
    getProjects: builder.query({ query: () => ({ resource: 'projects' }) }),
    getSkillPillars: builder.query({ query: () => ({ resource: 'skillPillars' }) }),
    getSkillCategories: builder.query({ query: () => ({ resource: 'skillCategories' }) }),
    getCertifications: builder.query({ query: () => ({ resource: 'certifications' }) }),
    getHonors: builder.query({ query: () => ({ resource: 'honors' }) }),
  }),
})

export const {
  useGetProfileQuery,
  useGetExperienceQuery,
  useGetEducationQuery,
  useGetProjectsQuery,
  useGetSkillPillarsQuery,
  useGetSkillCategoriesQuery,
  useGetCertificationsQuery,
  useGetHonorsQuery,
} = portfolioApi
