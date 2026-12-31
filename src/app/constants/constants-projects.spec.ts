import { Project } from '../models/project.model';
import { PERSONAL_PROJECTS, PROFESSIONAL_PROJECTS } from './constants-projects';

// Personal projects with no public repo to link to.
const WITHOUT_GITHUB = ['Craft Showcase (Sample)'];

const repeated = (values: string[]): string[] => values.filter((value, i) => values.indexOf(value) !== i);

const expectText = (project: Project): void => {
  expect(project.name.trim()).not.toBe('');
  expect(project.name).toBe(project.name.trim());
  expect(project.description.trim()).not.toBe('');
};

describe('personal projects', () => {
  PERSONAL_PROJECTS.forEach(project => {
    it(`should have a complete entry for ${project.name}`, () => {
      expectText(project);
      expect(project.link).toMatch(/^https:\/\/[a-z0-9-]+\.ryan-brock\.com\/$/i);
      if (WITHOUT_GITHUB.includes(project.name)) {
        expect(project.github).toBeUndefined();
      } else {
        expect(project.github).toMatch(/^https:\/\/github\.com\/rbrock44\/[\w.-]+$/);
      }
    });
  });

  it('should list each project once', () => {
    expect(repeated(PERSONAL_PROJECTS.map(project => project.name))).toEqual([]);
    expect(repeated(PERSONAL_PROJECTS.map(project => project.link!.toLowerCase()))).toEqual([]);
    expect(repeated(PERSONAL_PROJECTS.flatMap(project => project.github ?? []))).toEqual([]);
  });
});

describe('professional projects', () => {
  PROFESSIONAL_PROJECTS.forEach(company => {
    it(`should have complete entries for ${company.name}`, () => {
      expect(company.name.trim()).not.toBe('');
      expect(company.link).toMatch(/^https:\/\/\S+$/);
      expect(company.projects.length).toBeGreaterThan(0);
      expect(repeated(company.projects.map(project => project.name))).toEqual([]);

      company.projects.forEach(project => {
        expectText(project);
        if (project.link) {
          expect(project.link).toMatch(/^https:\/\/\S+$/);
        }
      });
    });
  });

  it('should list each company once', () => {
    expect(repeated(PROFESSIONAL_PROJECTS.map(company => company.name))).toEqual([]);
  });
});
