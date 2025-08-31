import React from 'react';
import { AlertTriangle, CheckCircle, Clock, FastForward, XCircle } from 'lucide-react';

const EnhancedPerformanceDashboard = ({ pageSpeedData, lead }) => {
  // If no data is available
  if (!pageSpeedData || !pageSpeedData[lead?.website]) {
    return null;
  }
  
  const data = pageSpeedData[lead.website];
  
  // Get SEO score as number
  const getSeoScore = () => {
    if (!lead?.SEOScore) return 50;
    const scoreMatch = lead.SEOScore.match(/(\d+)\/100/);
    return scoreMatch ? parseInt(scoreMatch[1]) : parseInt(lead.SEOScore);
  };
  
  const seoScore = getSeoScore();
  
  // Get status based on score
  const getStatus = (score) => {
    if (score >= 90) return { status: 'Excellent', color: '#28a745', icon: <CheckCircle className="w-4 h-4" /> };
    if (score >= 70) return { status: 'Good', color: '#4caf50', icon: <CheckCircle className="w-4 h-4" /> };
    if (score >= 50) return { status: 'Average', color: '#ff9800', icon: <Clock className="w-4 h-4" /> };
    if (score >= 30) return { status: 'Poor', color: '#f44336', icon: <AlertTriangle className="w-4 h-4" /> };
    return { status: 'Very Poor', color: '#d32f2f', icon: <XCircle className="w-4 h-4" /> };
  };
  
  const performance = getStatus(data.performance);
  const seo = getStatus(seoScore);

  return (
    <div className="mt-3 card border-0 shadow-sm">
      <div className="card-body p-4">
        <h5 className="card-title fw-semibold text-primary mb-3">Performance Analysis</h5>
        
        <div className="row mb-3">
          <div className="col-md-6">
            <div className="mb-3">
              <div className="d-flex justify-content-between mb-1">
                <span className="fw-medium text-dark">Performance</span>
                <div className="d-flex align-items-center">
                  <span className="me-2" style={{ color: performance.color }}>{performance.status}</span>
                  {performance.icon}
                </div>
              </div>
              <div className="progress" style={{ height: "8px" }}>
                <div 
                  className="progress-bar" 
                  role="progressbar" 
                  style={{ 
                    width: `${data.performance}%`, 
                    backgroundColor: performance.color 
                  }}
                  aria-valuenow={data.performance} 
                  aria-valuemin="0" 
                  aria-valuemax="100"
                ></div>
              </div>
              <div className="d-flex justify-content-between mt-1">
                <span className="text-muted small">Score: {data.performance}/100</span>
                {data.performance >= 75 && 
                  <span className="badge bg-success bg-opacity-10 text-success">
                    <FastForward className="w-3 h-3 me-1" /> Fast Loading
                  </span>
                }
              </div>
            </div>
            
            <div>
              <div className="d-flex justify-content-between mb-1">
                <span className="fw-medium text-dark">SEO Score</span>
                <div className="d-flex align-items-center">
                  <span className="me-2" style={{ color: seo.color }}>{seo.status}</span>
                  {seo.icon}
                </div>
              </div>
              <div className="progress" style={{ height: "8px" }}>
                <div 
                  className="progress-bar" 
                  role="progressbar" 
                  style={{ 
                    width: `${seoScore}%`, 
                    backgroundColor: seo.color 
                  }}
                  aria-valuenow={seoScore} 
                  aria-valuemin="0" 
                  aria-valuemax="100"
                ></div>
              </div>
              <div className="d-flex justify-content-between mt-1">
                <span className="text-muted small">Score: {seoScore}/100</span>
                {seoScore >= 75 && 
                  <span className="badge bg-success bg-opacity-10 text-success">
                    <CheckCircle className="w-3 h-3 me-1" /> Well Optimized
                  </span>
                }
              </div>
            </div>
          </div>
          
          <div className="col-md-6">
            <div className="row g-3">
              <div className="col-6">
                <div className="bg-light rounded p-3 h-100">
                  <div className="d-flex flex-column h-100">
                    <span className="text-muted small mb-1">First Contentful Paint</span>
                    <div className="d-flex align-items-center mt-auto">
                      <span className="fs-5 fw-medium">{data.fcp}</span>
                      <span 
                        className={`ms-2 badge ${parseFloat(data.fcp) < 1.8 ? 'bg-success' : 'bg-warning'}`}
                      >
                        {parseFloat(data.fcp) < 1.8 ? 'Fast' : 'Average'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="col-6">
                <div className="bg-light rounded p-3 h-100">
                  <div className="d-flex flex-column h-100">
                    <span className="text-muted small mb-1">Largest Contentful Paint</span>
                    <div className="d-flex align-items-center mt-auto">
                      <span className="fs-5 fw-medium">{data.lcp}</span>
                      <span 
                        className={`ms-2 badge ${parseFloat(data.lcp) < 2.5 ? 'bg-success' : 'bg-warning'}`}
                      >
                        {parseFloat(data.lcp) < 2.5 ? 'Good' : 'Needs Improvement'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="col-12">
                <div className="bg-light rounded p-3">
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <span className="text-muted small">Cumulative Layout Shift</span>
                      <div className="fs-5 fw-medium">{data.cls}</div>
                    </div>
                    {parseFloat(data.cls) < 0.1 ? (
                      <div className="bg-success bg-opacity-10 text-success px-3 py-2 rounded">
                        <div className="d-flex align-items-center">
                          <CheckCircle className="w-4 h-4 me-1" />
                          <span>Good</span>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-warning bg-opacity-10 text-warning px-3 py-2 rounded">
                        <div className="d-flex align-items-center">
                          <AlertTriangle className="w-4 h-4 me-1" />
                          <span>Needs Improvement</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="d-flex justify-content-between align-items-center mt-2">
          <div className="text-muted small">
            {data.performance >= 75 && seoScore >= 70 ? (
              <span className="text-success">This site has good performance and SEO optimization.</span>
            ) : data.performance >= 75 ? (
              <span className="text-warning">This site loads quickly but needs SEO improvements.</span>
            ) : seoScore >= 70 ? (
              <span className="text-warning">This site has good SEO but performance issues.</span>
            ) : (
              <span className="text-danger">This site needs improvements in both performance and SEO.</span>
            )}
          </div>
          
          
        </div>
      </div>
    </div>
  );
};

export default EnhancedPerformanceDashboard;