import React, { useState } from 'react';
import { Layers, Calendar as CalendarIcon, CheckSquare, ListTodo, Target, AlarmClockCheck, Lock, ChevronDown, ChevronLeft, Check } from 'lucide-react';

export interface WorkspaceConfig {
  showDailyToDo: boolean;
  showTargets: boolean;
  showFocusMode?: boolean;
  focusMode: 'full' | 'classic';
}

interface WorkspaceCustomizationSectionProps {
  config: WorkspaceConfig;
  onChangeConfig: (newConfig: WorkspaceConfig) => void;
}

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ checked, onChange, disabled }) => {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full p-0.5 transition-colors duration-200 ease-in-out focus:outline-none ${
        disabled
          ? 'opacity-50 cursor-not-allowed bg-slate-200 dark:bg-slate-700'
          : checked
          ? 'bg-[#0066FF]'
          : 'bg-[#D1D5DB] dark:bg-slate-600'
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
          checked ? 'translate-x-[20px]' : 'translate-x-0'
        }`}
      />
    </button>
  );
};

export const WorkspaceCustomizationSection: React.FC<WorkspaceCustomizationSectionProps> = ({
  config,
  onChangeConfig,
}) => {
  const [isTasksExpanded, setIsTasksExpanded] = useState(false);
  const [isFocusExpanded, setIsFocusExpanded] = useState(false);
  const [isFocusDropdownOpen, setIsFocusDropdownOpen] = useState(false);

  const isFocusEnabled = config.showFocusMode !== false;

  const handleDailyToDoChange = (value: boolean) => {
    onChangeConfig({
      ...config,
      showDailyToDo: value,
    });
  };

  const handleTargetsChange = (value: boolean) => {
    onChangeConfig({
      ...config,
      showTargets: value,
    });
  };

  const handleFocusToggle = (value: boolean) => {
    onChangeConfig({
      ...config,
      showFocusMode: value,
    });
    if (value) {
      setIsFocusExpanded(true);
    }
  };

  const handleSetFocusMode = (mode: 'full' | 'classic') => {
    onChangeConfig({
      ...config,
      focusMode: mode,
    });
  };

  return (
    <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-xs space-y-4">
      {/* Outer Main Card Header */}
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-[#0066FF] dark:text-[#60A5FA]">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
            Workspace Customization
          </h3>
        </div>
      </div>

      {/* Embedded Inner Card Container */}
      <div className="bg-slate-50/70 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-800 rounded-xl divide-y divide-slate-200/60 dark:divide-slate-800/80 text-xs overflow-visible relative">
        {/* 1. Calendar (Locked) */}
        <div className="p-3.5 flex items-center justify-between hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition">
          <div className="flex items-center gap-3">
            <CalendarIcon className="w-4.5 h-4.5 text-blue-500 shrink-0" />
            <span className="font-bold text-slate-900 dark:text-white">Calendar</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60">
              <Lock className="w-3 h-3" />
              <span>LOCKED</span>
            </span>
            <div className="w-7" />
          </div>
        </div>

        {/* 2. Tasks (Locked Core with Collapsible Sub-Row & Chevron on the Right) */}
        <div className="hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition">
          <div className="p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <CheckSquare className="w-4.5 h-4.5 text-indigo-500 shrink-0" />
              <button
                type="button"
                onClick={() => setIsTasksExpanded(!isTasksExpanded)}
                className="font-bold text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition cursor-pointer text-left"
              >
                Tasks
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60">
                <Lock className="w-3 h-3" />
                <span>LOCKED</span>
              </span>

              <button
                type="button"
                onClick={() => setIsTasksExpanded(!isTasksExpanded)}
                className="w-7 h-7 flex items-center justify-center p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700/50 transition cursor-pointer shrink-0"
                title={isTasksExpanded ? 'Collapse sub-options' : 'Expand sub-options'}
              >
                {isTasksExpanded ? (
                  <ChevronDown className="w-4 h-4 text-indigo-500" />
                ) : (
                  <ChevronLeft className="w-4 h-4 text-slate-400" />
                )}
              </button>
            </div>
          </div>

          {/* Expandable Daily To-Do Slider Switch Sub-Row */}
          {isTasksExpanded && (
            <div className="p-3 mx-3.5 mb-3 rounded-xl border border-indigo-200/60 dark:border-indigo-900/40 bg-indigo-50/40 dark:bg-indigo-950/20 flex items-center justify-between shadow-3xs">
              <div className="flex items-center gap-2">
                <ListTodo className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                <span className="font-semibold text-slate-700 dark:text-slate-300">Daily To-Do List</span>
              </div>

              <ToggleSwitch
                checked={config.showDailyToDo}
                onChange={handleDailyToDoChange}
              />
            </div>
          )}
        </div>

        {/* 3. Targets (Goals) */}
        <div className="p-3.5 flex items-center justify-between hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition">
          <div className="flex items-center gap-3">
            <Target className="w-4.5 h-4.5 text-cyan-500 shrink-0" />
            <span className="font-bold text-slate-900 dark:text-white">Targets</span>
          </div>

          <div className="flex items-center gap-2">
            <ToggleSwitch
              checked={config.showTargets}
              onChange={handleTargetsChange}
            />
            <div className="w-7" />
          </div>
        </div>

        {/* 4. Focus Mode (Toggleable with Collapsible Sub-Row & Chevron) */}
        <div className="hover:bg-slate-100/50 dark:hover:bg-slate-800/40 transition">
          <div className="p-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlarmClockCheck className="w-4.5 h-4.5 text-amber-500 shrink-0" />
              <button
                type="button"
                onClick={() => isFocusEnabled && setIsFocusExpanded(!isFocusExpanded)}
                className="font-bold text-slate-900 dark:text-white hover:text-amber-600 dark:hover:text-amber-400 transition cursor-pointer text-left"
              >
                Focus Mode
              </button>
            </div>

            <div className="flex items-center gap-2">
              <ToggleSwitch
                checked={isFocusEnabled}
                onChange={handleFocusToggle}
              />

              {isFocusEnabled ? (
                <button
                  type="button"
                  onClick={() => setIsFocusExpanded(!isFocusExpanded)}
                  className="w-7 h-7 flex items-center justify-center p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-slate-700/50 transition cursor-pointer shrink-0"
                  title={isFocusExpanded ? 'Collapse sub-options' : 'Expand sub-options'}
                >
                  {isFocusExpanded ? (
                    <ChevronDown className="w-4 h-4 text-amber-500" />
                  ) : (
                    <ChevronLeft className="w-4 h-4 text-slate-400" />
                  )}
                </button>
              ) : (
                <div className="w-7" />
              )}
            </div>
          </div>

          {/* Sub-row when Focus Mode is ON and expanded for choosing Focus Room vs Focus Timer */}
          {isFocusEnabled && isFocusExpanded && (
            <div className="p-3 mx-3.5 mb-3 rounded-xl border border-amber-200/60 dark:border-amber-900/40 bg-amber-50/40 dark:bg-amber-950/20 flex items-center justify-between shadow-3xs">
              <div className="flex items-center gap-2">
                <AlarmClockCheck className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span className="font-semibold text-slate-700 dark:text-slate-300">Focus Type</span>
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsFocusDropdownOpen(!isFocusDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-amber-400 transition cursor-pointer shadow-3xs"
                >
                  <span>{config.focusMode === 'classic' ? 'Focus Timer' : 'Focus Room'}</span>
                  <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isFocusDropdownOpen ? 'rotate-180 text-amber-500' : ''}`} />
                </button>

                {isFocusDropdownOpen && (
                  <div className="absolute right-0 mt-1 w-44 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg z-50 text-xs animate-in fade-in slide-in-from-top-1">
                    <button
                      type="button"
                      onClick={() => {
                        handleSetFocusMode('full');
                        setIsFocusDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-amber-50 dark:hover:bg-amber-950/30 transition ${
                        config.focusMode === 'full' ? 'font-bold text-amber-600 dark:text-amber-400 bg-amber-50/50 dark:bg-amber-950/20' : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span>Focus Room</span>
                      {config.focusMode === 'full' && <Check className="w-3.5 h-3.5 text-amber-500" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        handleSetFocusMode('classic');
                        setIsFocusDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-amber-50 dark:hover:bg-amber-950/30 transition ${
                        config.focusMode === 'classic' ? 'font-bold text-amber-600 dark:text-amber-400 bg-amber-50/50 dark:bg-amber-950/20' : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span>Focus Timer</span>
                      {config.focusMode === 'classic' && <Check className="w-3.5 h-3.5 text-amber-500" />}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


