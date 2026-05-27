import { AnalysisType } from "@/app/features/Analysis/domain/models/Analysis.models";
export interface HistoryReviews
{
  [analysisId: string]: AnalysisType;
}

export class AnalysisHistory
{
  private history: HistoryReviews;  

  constructor(startingHistory: HistoryReviews = {}) 
  {
    this.history = startingHistory;
  }

  public hasHistoryReviewed(analysisId: string): boolean 
  {
    return analysisId in this.history;
  }

  public getSavedHistory(analysisId: string): AnalysisType | undefined 
  {
    return this.history[analysisId];
  }

  public saveHistory(analysisId: string, reviewData: AnalysisType): void 
  {
    this.history[analysisId] = reviewData;
  }
}