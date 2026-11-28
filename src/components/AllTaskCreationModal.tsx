/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Calendar,
  Clock,
  Tag as TagIcon,
  AlignLeft,
  CheckSquare,
  ListTodo,
  Check,
  Target,
  ChevronDown
} from 'lucide-react';
import { Task, TaskStatus, TaskGroup, Goal, getLocalISODate } from '../types';

interface AllTaskCreationModalProps {
  isOpen: boolean;
  onClose: () => void;
  groups: TaskGroup[];
  defaultGroupId?: string;
  tasks: Task[];
  goals?: Goal[];
  onSaveTask: (taskData: Omit<Task, 'id'>) => void;
}

export default function AllTaskCreationModal({
  isOpen,
  onClose,
  groups,
  defaultGroupId,
  tasks,
  goals = [],
  onSaveTask,
}: AllTaskCreationModalProps) {
  const [title, setTitle] = useState('');
  const [isUnplanned, setIsUnplanned] = useState(false);
  const [date, setDate] = useState(getLocalISODate());
  const [startTime, setStartTime] = useState('09:50');
  const [endTime, setEndTime] = useState('11:20');
  const [taskStatus, setTaskStatus] = useState<TaskStatus>('todo');
  const [groupId, setGroupId] = useState(defaultGroupId || groups[0]?.id || 'group-1');
  const [goalId, setGoalId] = useState('');
  const [description, setDescription] = useState('');

  const titleInputRef = useRef<HTMLInputElement>(null);

  const activeGoals = useMemo(() => (goals || []).filter((g) => !g.completed), [goals]);
  const currentGroup = useMemo(() => groups.find((g) => g.id === groupId), [groups, groupId]);
  const activeCategoryName = currentGroup?.name || '';

  // Recommended vs Other goals
  const { recommendedGoals, otherGoals } = useMemo(() => {
    if (!activeGoals || activeGoals.length === 0) return { recommendedGoals: [], otherGoals: [] };

    const rec: Goal[] = [];
    const oth: Goal[] = [];
    const categoryLower = activeCategoryName.trim().toLowerCase();

    activeGoals.forEach((g) => {
      let isMatch = false;
      if (g.groupIds && g.groupIds.includes(groupId)) {
        isMatch = true;
      }
      if (!isMatch && categoryLower) {
        const goalTitleLower = g.title.toLowerCase();
        if (goalTitleLower.includes(categoryLower) || categoryLower.includes(goalTitleLower)) {
          isMatch = true;
        }
      }
      if (isMatch) {
        rec.push(g);
      } else {
        oth.push(g);
      }
    });

    if (rec.length === 0 && oth.length > 0) {
      const unassigned = oth.filter((g) => (!g.groupIds || g.groupIds.length === 0));
      if (unassigned.length > 0) {
        return {
          recommendedGoals: unassigned,
          otherGoals: oth.filter((g) => !unassigned.includes(g)),
        };
      }
      return { recommendedGoals: oth, otherGoals: [] };
    }

    return { recommendedGoals: rec, otherGoals: oth };
  }, [activeGoals, groupId, activeCategoryName]);

  // Auto-select top recommended goal when group changes
  useEffect(() => {
    if (isOpen && recommendedGoals.length > 0) {
      setGoalId(recommendedGoals[0].id);
    }
  }, [groupId, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTitle('');
      setIsUnplanned(false);
      setDate(getLocalISODate());
      setStartTime('09:50');
      setEndTime('11:20');
      setTaskStatus('todo');
      setGroupId(defaultGroupId || groups[0]?.id || 'group-1');
      setGoalId(recommendedGoals[0]?.id || '');
      setDescription('');
      setTimeout(() => {
        titleInputRef.current?.focus({ preventScroll: true });
      }, 50);
    }
  }, [isOpen, defaultGroupId, groups]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalTitle = title.trim() || '(No title)';
    const resolvedGoal = goals.find(g => g.id === goalId);

    const taskData: Omit<Task, 'id'> = {
      title: finalTitle,
      description: description.trim() || undefined,
      date: isUnplanned ? '' : date,
      startTime: isUnplanned ? undefined : (startTime || undefined),
      endTime: isUnplanned ? undefined : (endTime || undefined),
      status: taskStatus,
      groupId: groupId || groups[0]?.id || 'group-1',
      goalId: goalId || undefined,
      goalName: resolvedGoal ? resolvedGoal.title : undefined,
      isUnplanned,
    };

    onSaveTask(taskData);
    onClose();
  };

  const todaysTasks = tasks.filter((t) => t.date === date && t.status !== 'done');
  const unplannedTasks = tasks.filter((t) => (!t.date || t.date === '' || t.isUnplanned) && t.status !== 'done');

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 pointer-events-none bg-transparent transition-opacity duration-200">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="fixed top-20 left-1/2 -translate-x-1/2 w-[calc(100vw-2rem)] max-w-[520px] bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl border border-slate-200/90 dark:border-slate-800 flex flex-col max-h-[calc(100vh-6rem)] overflow-hidden select-text pointer-events-auto text-slate-900 dark:text-slate-100"
          >
            {/* Header / Title Input Section */}
            <div className="p-5 pb-3 border-b border-slate-100 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Create New Task</h3>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-7 h-7 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 flex items-center justify-center transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <input
                ref={titleInputRef}
                type="text"
                placeholder="Add task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-xl font-medium text-slate-900 dark:text-white placeholder-slate-400 border-b-2 border-slate-200 dark:border-slate-700 pb-1.5 focus:outline-none focus:border-[#0b57d0] dark:focus:border-[#0066FF] transition-colors bg-transparent"
              />

              {/* Unplanned Checkbox */}
              <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isUnplanned}
                  onChange={(e) => setIsUnplanned(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Unplanned (No date or time)
                </span>
              </label>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
              <div className="p-5 space-y-4 overflow-y-auto max-h-[60vh]">
                {/* Time row (Disabled or hidden when unplanned) */}
                <div className={`flex items-start gap-3.5 transition-opacity ${isUnplanned ? 'opacity-40 pointer-events-none' : ''}`}>
                  <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-2" />
                  <div className="flex-1 space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Date & Time</label>
                    <div className="flex items-center gap-2 flex-wrap">
                      <input
                        type="date"
                        value={date}
                        disabled={isUnplanned}
                        onChange={(e) => setDate(e.target.value)}
                        className="text-xs font-medium text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5 bg-slate-50/50 dark:bg-slate-800"
                      />
                      <input
                        type="time"
                        value={startTime}
                        disabled={isUnplanned}
                        onChange={(e) => setStartTime(e.target.value)}
                        className="text-xs font-sans tabular-nums text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1.5 bg-slate-50/50 dark:bg-slate-800"
                      />
                      <span className="text-slate-400">–</span>
                      <input
                        type="time"
                        value={endTime}
                        disabled={isUnplanned}
                        onChange={(e) => setEndTime(e.target.value)}
                        className="text-xs font-sans tabular-nums text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1.5 bg-slate-50/50 dark:bg-slate-800"
                      />
                      {startTime && endTime && !isUnplanned && (
                        <span className="text-[10px] font-bold text-[#0b57d0] dark:text-[#60A5FA] bg-blue-50 dark:bg-blue-950/50 px-2.5 py-1 rounded-full border border-blue-200 dark:border-blue-900">
                          1 hr 30 mins
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Daily To-Do Dropdown (Split into Today's To-Do and Unplanned To-Do) */}
                <div className="flex items-start gap-3.5">
                  <ListTodo className="w-4 h-4 text-slate-400 shrink-0 mt-2" />
                  <div className="flex-1 relative">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Daily To-Do</label>
                    <select
                      value={title}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (val) setTitle(val);
                      }}
                      className="w-full text-xs text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-2 mt-1 bg-white dark:bg-slate-800 cursor-pointer"
                    >
                      <option value="">-- Unassigned --</option>
                      {todaysTasks.length > 0 && (
                        <optgroup label="Today's To-Do">
                          {todaysTasks.map((t) => (
                            <option key={t.id} value={t.title}>{t.title} ({t.date})</option>
                          ))}
                        </optgroup>
                      )}
                      {unplannedTasks.length > 0 && (
                        <optgroup label="Unplanned To-Do (Not planned yet)">
                          {unplannedTasks.map((t) => (
                            <option key={t.id} value={t.title}>{t.title} (Unplanned)</option>
                          ))}
                        </optgroup>
                      )}
                    </select>
                  </div>
                </div>

                {/* Status */}
                <div className="flex items-start gap-3.5">
                  <CheckSquare className="w-4 h-4 text-slate-400 shrink-0 mt-2" />
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Status</label>
                    <div className="flex gap-2 mt-1">
                      {(['todo', 'done'] as TaskStatus[]).map((status) => {
                        const isSelected = taskStatus === status;
                        return (
                          <button
                            key={status}
                            type="button"
                            onClick={() => setTaskStatus(status)}
                            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                              isSelected
                                ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300'
                                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50'
                            }`}
                          >
                            {status === 'todo' ? 'To Do' : 'Completed'}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Task Group */}
                <div className="flex items-start gap-3.5">
                  <TagIcon className="w-4 h-4 text-slate-400 shrink-0 mt-2" />
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Task Group</label>
                    <select
                      value={groupId}
                      onChange={(e) => setGroupId(e.target.value)}
                      className="w-full text-xs text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-2 mt-1 bg-white dark:bg-slate-800 cursor-pointer"
                    >
                      <option value="">-- Unassigned --</option>
                      {groups.map((g) => (
                        <option key={g.id} value={g.id}>{g.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Target Group (Goals) - Positioned Below Task Group */}
                <div className="flex items-start gap-3.5">
                  <Target className="w-4 h-4 text-indigo-500 shrink-0 mt-2" />
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Target Group</label>
                    <select
                      value={goalId}
                      onChange={(e) => setGoalId(e.target.value)}
                      className="w-full text-xs text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-2 mt-1 bg-white dark:bg-slate-800 cursor-pointer font-medium"
                    >
                      <option value="">-- Unassigned --</option>
                      {recommendedGoals.length > 0 && (
                        <optgroup label={`Recommended for ${activeCategoryName}`}>
                          {recommendedGoals.map((g) => (
                            <option key={g.id} value={g.id}>{g.title}</option>
                          ))}
                        </optgroup>
                      )}
                      {otherGoals.length > 0 && (
                        <optgroup label="Other targets">
                          {otherGoals.map((g) => (
                            <option key={g.id} value={g.id}>{g.title}</option>
                          ))}
                        </optgroup>
                      )}
                      {activeGoals.length === 0 && (
                        <option value="" disabled>No active targets available</option>
                      )}
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div className="flex items-start gap-3.5">
                  <AlignLeft className="w-4 h-4 text-slate-400 shrink-0 mt-2" />
                  <div className="flex-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Description</label>
                    <textarea
                      placeholder="Add description or notes..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={2}
                      className="w-full text-xs text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-2 mt-1 resize-none bg-slate-50/50 dark:bg-slate-800 placeholder-slate-400"
                    />
                  </div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0F172A]/70 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-1.5 rounded-full text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-1.5 rounded-full text-xs font-medium bg-[#0b57d0] dark:bg-[#0066FF] hover:bg-[#0842a0] text-white shadow-xs transition cursor-pointer"
                >
                  Save
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
