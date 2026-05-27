const calculateTrackCoverage = (score: number): string => 
{
  const circleRadius = 44;
  const totalPerimeter = 2 * Math.PI * circleRadius;
  
  const maximumScore = 100;
  const progressRatio = score / maximumScore;
  
  const filledSegment = progressRatio * totalPerimeter;

  return `${filledSegment} ${totalPerimeter}`;
};

export {
    calculateTrackCoverage
}