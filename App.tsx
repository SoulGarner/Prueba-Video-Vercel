
import React from 'react';
import { useState } from 'react';
import SessionForm from './components/SessionForm';
import SessionDisplay from './components/SessionDisplay';
import { generateSessionPlan } from './services/geminiService';
import { CURSOS, GRADOS } from './constants';
import type { SessionData } from './types';

function App(): React.ReactNode {
  const [course, setCourse] = useState<string>(CURSOS[0]);
  const [grade, setGrade] = useState<string>(GRADOS[0]);
  const [teacher, setTeacher] = useState<string>('');
  const [section, setSection] = useState<string>('A');
  const [sessionNumber, setSessionNumber] = useState<string>('1');
  const [sessionTopic, setSessionTopic] = useState<string>('');

  const [sessionData, setSessionData] = useState<SessionData | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [showDisplay, setShowDisplay] = useState<boolean>(false);

  const handleGenerate = async () => {
    if (!teacher.trim() || !sessionTopic.trim() || !sessionNumber) {
      setError('Por favor, complete todos los campos requeridos.');
      return;
    }
    setError(null);
    setIsGenerating(true);
    setSessionData(null);

    try {
      const data = await generateSessionPlan({
        course,
        grade,
        teacher,
        section,
        sessionNumber,
        sessionTopic,
      });
      setSessionData(data);
      setShowDisplay(true);
    } catch (err) {
      console.error(err);
      setError('Hubo un error al generar la sesión. Por favor, inténtalo de nuevo.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleBack = () => {
    setShowDisplay(false);
    setSessionData(null);
    setError(null);
  };

  return (
    <main className="bg-slate-100 min-h-screen p-4 sm:p-8 flex justify-center items-start font-sans">
      <div className="w-full transition-all duration-500">
        {showDisplay && sessionData ? (
          <SessionDisplay
            course={course}
            grade={grade}
            teacher={teacher}
            section={section}
            sessionNumber={sessionNumber}
            sessionData={sessionData}
            onBack={handleBack}
          />
        ) : (
          <div className="max-w-lg mx-auto">
            <SessionForm
              course={course}
              setCourse={setCourse}
              grade={grade}
              setGrade={setGrade}
              teacher={teacher}
              setTeacher={setTeacher}
              section={section}
              setSection={setSection}
              sessionNumber={sessionNumber}
              setSessionNumber={setSessionNumber}
              sessionTopic={sessionTopic}
              setSessionTopic={setSessionTopic}
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
            />
            {error && <p className="text-red-500 text-center mt-4 bg-red-100 p-3 rounded-md">{error}</p>}
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
