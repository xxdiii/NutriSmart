'use client';

import { useState } from 'react';
import type { MealPlanOutput } from '@/ai/flows/meal-plan-generation';
import { Icons } from '@/components/icons';
import { MealPlan } from '@/components/meal-plan';
import { ProgressTracker } from '@/components/progress-tracker';
import { ShoppingList } from '@/components/shopping-list';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import type { UserProfile } from '@/lib/types';
import { CalendarDays, LineChart, LogOut, Settings, ShoppingCart, User } from 'lucide-react';
import { OnboardingForm } from './onboarding-form';

interface DashboardProps {
  userProfile: UserProfile;
  mealPlan: MealPlanOutput;
}

export function Dashboard({ userProfile, mealPlan }: DashboardProps) {
  const [activeView, setActiveView] = useState('mealPlan');

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2">
            <Icons.Logo className="w-8 h-8 text-primary" />
            <span className="text-lg font-semibold font-headline">NutriSmart</span>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveView('mealPlan')}
                isActive={activeView === 'mealPlan'}
              >
                <CalendarDays />
                Meal Plan
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveView('shoppingList')}
                isActive={activeView === 'shoppingList'}
              >
                <ShoppingCart />
                Shopping List
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => setActiveView('progress')}
                isActive={activeView === 'progress'}
              >
                <LineChart />
                Progress
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="bg-background">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <SidebarTrigger className="md:hidden" />
          <h2 className="text-xl font-semibold font-headline">
            {activeView === 'mealPlan' && 'Your Weekly Meal Plan'}
            {activeView === 'shoppingList' && 'Your Shopping List'}
            {activeView === 'progress' && 'Your Progress'}
            {activeView === 'profile' && 'Your Profile'}
            {activeView === 'settings' && 'Settings'}
          </h2>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Avatar className="cursor-pointer">
                <AvatarImage src={`https://avatar.vercel.sh/user.png`} alt="User" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setActiveView('profile')}>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setActiveView('settings')}>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => window.location.reload()}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Start Over</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          {activeView === 'mealPlan' && (
            <MealPlan mealPlan={mealPlan} userProfile={userProfile} />
          )}
          {activeView === 'shoppingList' && <ShoppingList mealPlan={mealPlan} />}
          {activeView === 'progress' && <ProgressTracker />}
          {activeView === 'profile' && <ProfilePage userProfile={userProfile} />}
          {activeView === 'settings' && <SettingsPage />}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}

function ProfilePage({ userProfile }: { userProfile: UserProfile }) {
  return (
    <div className="w-full max-w-4xl mx-auto">
        <OnboardingForm 
          onSubmit={() => {}} 
          initialValues={userProfile}
          isEditing={true}
        />
    </div>
  );
}

function SettingsPage() {
  return (
    <div>
      <h3 className="text-2xl font-bold">Settings</h3>
      <p>Manage your account settings here.</p>
    </div>
  );
}
