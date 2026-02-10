
import React, { useState, useEffect } from 'react';
import { ViewType, Pet, AdoptionFormData } from './types';
import Home from './views/Home';
import PetDetail from './views/PetDetail';
import Application from './views/Application';
import PersonalInfo from './views/PersonalInfo';
import Review from './views/Review';
import Success from './views/Success';
import Messages from './views/Messages';
import Profile from './views/Profile';
import Chat from './views/Chat';
import Favorites from './views/Favorites';
import Navigation from './components/Navigation';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewType>(ViewType.HOME);
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('pet_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  const [formData, setFormData] = useState<AdoptionFormData>({
    housing: '公寓',
    experience: '有经验的',
    time: 6,
    reason: '',
    fullName: '',
    phone: '',
    email: '',
    address: ''
  });

  useEffect(() => {
    localStorage.setItem('pet_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const navigateTo = (view: ViewType) => setCurrentView(view);

  const handlePetClick = (pet: Pet) => {
    setSelectedPet(pet);
    navigateTo(ViewType.DETAIL);
  };

  const toggleFavorite = (id: string) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const updateFormData = (data: Partial<AdoptionFormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const handleSubmitApplication = async (finalData?: Partial<AdoptionFormData>) => {
    const dataToSubmit = { ...formData, ...finalData };
    if (finalData) {
      updateFormData(finalData);
    }

    if (!selectedPet) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/adoptions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          petId: selectedPet.id,
          ...dataToSubmit
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      const result = await response.json();
      console.log('Submission success:', result);

      navigateTo(ViewType.SUCCESS);
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('提交失败，请稍后重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderView = () => {
    switch (currentView) {
      case ViewType.HOME:
        return (
          <Home
            onPetClick={handlePetClick}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        );
      case ViewType.FAVORITES:
        return (
          <Favorites
            onPetClick={handlePetClick}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        );
      case ViewType.DETAIL:
        return selectedPet ? (
          <PetDetail
            pet={selectedPet}
            isFavorited={favorites.includes(selectedPet.id)}
            onToggleFavorite={() => toggleFavorite(selectedPet.id)}
            onBack={() => navigateTo(ViewType.HOME)}
            onApply={() => navigateTo(ViewType.APPLICATION)}
            onChat={() => navigateTo(ViewType.CHAT)}
          />
        ) : null;
      case ViewType.APPLICATION:
        return (
          <Application
            formData={formData}
            onBack={() => navigateTo(ViewType.DETAIL)}
            onNext={(data) => {
              updateFormData(data);
              navigateTo(ViewType.PERSONAL_INFO);
            }}
          />
        );
      case ViewType.PERSONAL_INFO:
        return (
          <PersonalInfo
            formData={formData}
            onBack={() => navigateTo(ViewType.APPLICATION)}
            onNext={(data) => {
              handleSubmitApplication(data);
            }}
            isSubmitting={isSubmitting}
          />
        );
      case ViewType.SUCCESS:
        return selectedPet ? (
          <Success
            pet={selectedPet}
            onDone={() => navigateTo(ViewType.HOME)}
          />
        ) : null;
      case ViewType.MESSAGES:
        return <Messages onChatOpen={() => navigateTo(ViewType.CHAT)} />;
      case ViewType.PROFILE:
        return (
          <Profile
            onViewFavorites={() => navigateTo(ViewType.FAVORITES)}
            favoritesCount={favorites.length}
          />
        );
      case ViewType.CHAT:
        return <Chat onBack={() => navigateTo(ViewType.MESSAGES)} petName={selectedPet?.name} />;
      default:
        return <Home onPetClick={handlePetClick} favorites={favorites} onToggleFavorite={toggleFavorite} />;
    }
  };

  const showNav = [ViewType.HOME, ViewType.MESSAGES, ViewType.PROFILE, ViewType.FAVORITES].includes(currentView);

  return (
    <div className="flex justify-center min-h-screen bg-gray-200">
      <div className="relative w-full max-w-[480px] h-screen bg-white shadow-2xl overflow-hidden flex flex-col">
        <div className="flex-1 overflow-y-auto no-scrollbar">
          {renderView()}
        </div>
        {showNav && <Navigation currentView={currentView} onNavigate={navigateTo} />}
      </div>
    </div>
  );
};

export default App;
