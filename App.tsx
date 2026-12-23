import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import { AppScreen, CategoryId, VoiceId } from './src/data/types';
import { HomeScreen } from './src/screens/HomeScreen';
import { LearnScreen } from './src/screens/LearnScreen';
import { QuizScreen } from './src/screens/QuizScreen';
import { getActiveVoice } from './src/services/audio';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>({ name: 'home' });
  const [totalStars, setTotalStars] = useState(0);
  const [lastChoiceCount, setLastChoiceCount] = useState<2 | 4>(4);
  const [activeVoice, setActiveVoice] = useState<VoiceId>(getActiveVoice());

  const goHome = () => setScreen({ name: 'home' });

  const openLearn = (categoryId: CategoryId) => {
    setScreen({ name: 'learn', categoryId });
  };

  const openQuiz = (categoryId: CategoryId, choiceCount: 2 | 4 = lastChoiceCount) => {
    setLastChoiceCount(choiceCount);
    setScreen({ name: 'quiz', categoryId, choiceCount });
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar style="dark" />
        {screen.name === 'home' && (
          <HomeScreen
            totalStars={totalStars}
            activeVoice={activeVoice}
            onChangeVoice={setActiveVoice}
            onStartLearn={openLearn}
            onStartQuiz={openQuiz}
          />
        )}
        {screen.name === 'learn' && (
          <LearnScreen
            categoryId={screen.categoryId}
            activeVoice={activeVoice}
            onChangeVoice={setActiveVoice}
            onBack={goHome}
            onStartQuiz={(catId) => openQuiz(catId, lastChoiceCount)}
          />
        )}
        {screen.name === 'quiz' && (
          <QuizScreen
            categoryId={screen.categoryId}
            choiceCount={screen.choiceCount}
            onBack={goHome}
            onSwitchToLearn={openLearn}
            onEarnStar={() => setTotalStars((s) => s + 1)}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFDF5',
  },
});
