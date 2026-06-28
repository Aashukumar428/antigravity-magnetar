// frontend-react/src/modules/items/components/StepProgressBar.jsx

import React, { useMemo } from 'react';
import { Check } from 'lucide-react';

export default function StepProgressBar({ steps, currentStep, fieldCompletion }) {
  // Calculate completion percentage between current step and next step
  const getStepProgress = (stepIndex) => {
    if (stepIndex < currentStep) return 100;
    if (stepIndex === currentStep) {
      const step = steps[stepIndex];
      const filledCount = step.fields.filter(field => fieldCompletion[field]).length;
      return (filledCount / step.fields.length) * 100;
    }
    return 0;
  };



  return (
    <div style={{ padding: 3, background: 'transparent', margin: 0 }}>




      {/* Step Progress with Checkpoints */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        padding: '0',
        marginTop: '0'
      }}>
        {steps.map((step, index) => {
          const stepProgress = getStepProgress(index);
          const isCompleted = stepProgress === 100;
          const isCurrent = index === currentStep;
          const isFuture = index > currentStep;

          return (
            <React.Fragment key={index}>
              {/* Checkpoint Circle */}
              <div style={{
                width: '18px',
                height: '18px',
                borderRadius: '50%',
                background: isCompleted
                  ? 'linear-gradient(135deg, #22c55e, #16a34a)'
                  : isCurrent
                    ? 'linear-gradient(135deg, #3b82f6, #2563eb)'
                    : '#e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '11px',
                fontWeight: 600,
                position: 'relative',
                zIndex: 2,
                transition: 'all 0.3s ease',
                boxShadow: isCurrent ? '0 0 0 3px rgba(37, 99, 235, 0.2)' : 'none',
                flexShrink: 0
              }}>
                {/* Absolutely Centered Label */}
                <div style={{
                  position: 'absolute',
                  bottom: '100%',
                  left: index === 0 ? '0' : index === steps.length - 1 ? 'auto' : '50%',
                  right: index === steps.length - 1 ? '0' : 'auto',
                  transform: index === 0 ? 'none' : index === steps.length - 1 ? 'none' : 'translateX(-50%)',
                  marginBottom: '6px',
                  fontSize: '9px',
                  fontWeight: isCurrent ? 600 : 500,
                  color: index <= currentStep ? '#0f172a' : '#94a3b8',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease',
                  letterSpacing: '0.3px'
                }}>
                  {step.label}
                </div>
                {isCompleted ? (
                  <Check size={10} strokeWidth={3} />
                ) : (
                  index + 1
                )}
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div style={{
                  flex: 1,
                  height: '3px',
                  background: '#e2e8f0',
                  borderRadius: '2px',
                  position: 'relative',
                  overflow: 'hidden',
                  margin: '0 4px'
                }}>
                  <div style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    height: '100%',
                    width: `${getStepProgress(index)}%`,
                    background: isCompleted
                      ? 'linear-gradient(90deg, #22c55e, #16a34a)'
                      : 'linear-gradient(90deg, #3b82f6, #2563eb)',
                    borderRadius: '2px',
                    transition: 'width 0.3s ease'
                  }} />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

    </div>
  );
}
