import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { INTEREST_OPTIONS, SKILL_OPTIONS } from '../../constants/assessment';

// Components
import AssessmentLayout from './AssessmentLayout';
import BasicInfo from './components/BasicInfo';
import EducationInfo from './components/EducationInfo';
import ChipSelection from './components/ChipSelection';
import ConstraintsInfo from './components/ConstraintsInfo';
import PreferencesInfo from './components/PreferencesInfo';

export default function Assessment() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    interests: [],
    skills: [],
    studyHours: 4,
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const totalSteps = 6;

  const updateData = (newData) => {
    setFormData(prev => ({ ...prev, ...newData }));
    // Clear error for fields being updated
    const newErrors = { ...errors };
    Object.keys(newData).forEach(key => delete newErrors[key]);
    setErrors(newErrors);
  };

  const toggleInterest = (interest) => {
    const current = formData.interests || [];
    if (current.includes(interest)) {
      updateData({ interests: current.filter(i => i !== interest) });
    } else if (current.length < 5) {
      updateData({ interests: [...current, interest] });
    }
  };

  const toggleSkill = (skill) => {
    const current = formData.skills || [];
    if (current.includes(skill)) {
      updateData({ skills: current.filter(s => s !== skill) });
    } else if (current.length < 5) {
      updateData({ skills: [...current, skill] });
    }
  };

  const validateStep = () => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.name) newErrors.name = "Name is required";
      if (!formData.city) newErrors.city = "City is required";
    } else if (step === 2) {
      if (!formData.educationLevel) newErrors.educationLevel = "Please select education level";
    } else if (step === 3) {
      if (!formData.interests || formData.interests.length === 0) newErrors.interests = "Select at least one interest";
    } else if (step === 4) {
      if (!formData.skills || formData.skills.length === 0) newErrors.skills = "Select at least one skill";
    } else if (step === 6) {
      if (!formData.workPreference) newErrors.workPreference = "Please select a work preference";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (step < totalSteps) {
        setStep(step + 1);
        window.scrollTo(0, 0);
      } else {
        handleSubmit();
      }
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
      window.scrollTo(0, 0);
    }
  };

  const handleSubmit = () => {
    setIsLoading(true);
    // Simulate assessment processing
    setTimeout(() => {
      setIsLoading(false);
      navigate('/processing'); 
    }, 1000);
  };

  return (
    <AssessmentLayout
      currentStep={step}
      totalSteps={totalSteps}
      onNext={handleNext}
      onPrev={handlePrev}
      isValid={true} // Validation UI happens inside steps
      isLoading={isLoading}
      isLastStep={step === totalSteps}
    >
      {step === 1 && (
        <BasicInfo formData={formData} updateData={updateData} errors={errors} />
      )}
      {step === 2 && (
        <EducationInfo formData={formData} updateData={updateData} errors={errors} />
      )}
      {step === 3 && (
        <ChipSelection 
          title="What are you interested in?"
          subtitle="Select up to 5 areas that excite you (Min 1)."
          options={INTEREST_OPTIONS}
          selectedItems={formData.interests}
          onToggle={toggleInterest}
          error={errors.interests}
        />
      )}
      {step === 4 && (
        <ChipSelection 
          title="What are your current skills?"
          subtitle="Be honest - we'll suggest roadmaps to help you learn the rest (Min 1)."
          options={SKILL_OPTIONS}
          selectedItems={formData.skills}
          onToggle={toggleSkill}
          error={errors.skills}
        />
      )}
      {step === 5 && (
        <ConstraintsInfo formData={formData} updateData={updateData} errors={errors} />
      )}
      {step === 6 && (
        <PreferencesInfo formData={formData} updateData={updateData} errors={errors} />
      )}
    </AssessmentLayout>
  );
}
