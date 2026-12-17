import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { KioskHeader } from '@/components/kiosk/KioskHeader';
import { Stepper } from '@/components/kiosk/Stepper';
import { StepBranch } from '@/components/kiosk/steps/StepBranch';
import { StepCustomer } from '@/components/kiosk/steps/StepCustomer';
import { StepLanguage } from '@/components/kiosk/steps/StepLanguage';
import { StepPriorityType } from '@/components/kiosk/steps/StepPriorityType';
import { StepService } from '@/components/kiosk/steps/StepService';
import { StepSuccess } from '@/components/kiosk/steps/StepSuccess';
import { StepSummary } from '@/components/kiosk/steps/StepSummary';
import { StepTicketType } from '@/components/kiosk/steps/StepTicketType';
import { StepWelcome } from '@/components/kiosk/steps/StepWelcome';
import { KioskColors } from '@/constants/kiosk-theme';
import { KioskProvider, useKiosk } from '@/context/kiosk-context';

function KioskScreens() {
  const { step, ticketType, setupHydrated, hasSavedSetup } = useKiosk();
  const isPriorityFlow = ticketType === 'priority';
  // Kiosk code and branch are one-time setup, so the customer progress starts at 1.
  const setupSteps = hasSavedSetup ? 2 : 0;
  const totalSteps = (isPriorityFlow ? 8 : 7) - setupSteps;
  const displayStep = step - setupSteps;
  const showStepper = setupHydrated && displayStep >= 1 && displayStep <= totalSteps;

  if (!setupHydrated) {
    return (
      <View style={styles.root}>
        <StatusBar style="light" />
        <KioskHeader />
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={KioskColors.navy} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <KioskHeader />
      {showStepper ? <Stepper current={displayStep} total={totalSteps} /> : null}
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          {step === 1 && <StepWelcome />}
          {step === 2 && <StepBranch />}
          {step === 3 && <StepLanguage />}
          {step === 4 && <StepService />}
          {step === 5 && <StepTicketType />}
          {step === 6 && (isPriorityFlow ? <StepPriorityType /> : <StepCustomer />)}
          {step === 7 && (isPriorityFlow ? <StepCustomer /> : <StepSummary />)}
          {step === 8 && (isPriorityFlow ? <StepSummary /> : <StepSuccess />)}
          {step === 9 && <StepSuccess />}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

export default function KioskScreen() {
  return (
    <KioskProvider>
      <SafeAreaView style={styles.safe} edges={['bottom', 'left', 'right']}>
        <KioskScreens />
      </SafeAreaView>
    </KioskProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: KioskColors.paleBg,
  },
  root: {
    flex: 1,
    backgroundColor: KioskColors.paleBg,
  },
  flex: {
    flex: 1,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 32,
    alignItems: 'center',
  },
});
