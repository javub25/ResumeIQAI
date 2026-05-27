import type { Config } from "jest";
import nextJest from "next/jest.js";

const createJestConfig = nextJest({ dir: "./" });

const config: Config = {
  coverageProvider: "v8",
  testEnvironment: "jsdom",
  setupFilesAfterEnv: [
    "<rootDir>/jest.setup.ts", 
    "<rootDir>/src/app/shared/__tests__/clearMockCalls.mocks.ts"
  ],
  testPathIgnorePatterns: [
    '<rootDir>/src/app/features/Experience/presentation/__tests__/*',
    '<rootDir>/src/app/features/Resume/presentation/__tests__/*',
    '<rootDir>/src/app/features/dropZone/__tests__/*',
    '<rootDir>/src/app/features/Analysis/presentation/__tests__/*',
    '<rootDir>/src/app/shared/__tests__/*'
  ],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
};

export default createJestConfig(config);
