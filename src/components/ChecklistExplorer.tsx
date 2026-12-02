import { useState } from 'react';
import { Check } from 'lucide-react';
import { CHECKLIST_ROOMS, ChecklistRoom } from '../data/maidsData';

export function ChecklistExplorer() {
  const [activeRoom, setActiveRoom] = useState<ChecklistRoom['id']>('kitchen');
  const [tier, setTier] = useState<'routine' | 'deep'>('routine');

  const currentRoom = CHECKLIST_ROOMS.find((r) => r.id === activeRoom) ?? CHECKLIST_ROOMS[0];

  return (
    <section id="checklist" className="py-12 sm:py-14 lg:py-16 bg-[#F2F1EC] border-b border-[#E4E2DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium text-[#1B4D3E] mb-1.5">
              Quality Control Standard
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#161B18]">
              Inspect our room-by-room cleaning checklist.
            </h2>
          </div>

          {/* Interactive Tier Switcher */}
          <div
            role="group"
            aria-label="Cleaning tier comparison"
            className="inline-flex items-center p-1 bg-white border border-[#E4E2DA] rounded-xl self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setTier('routine')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-10 ${
                tier === 'routine'
                  ? 'bg-[#1B4D3E] text-white'
                  : 'text-[#525B56] hover:text-[#161B18]'
              }`}
            >
              Routine Maintenance
            </button>
            <button
              type="button"
              onClick={() => setTier('deep')}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-10 ${
                tier === 'deep'
                  ? 'bg-[#1B4D3E] text-white'
                  : 'text-[#525B56] hover:text-[#161B18]'
              }`}
            >
              Deep &amp; Make-Ready
            </button>
          </div>
        </div>

        {/* Room Tabs + Detail Panel */}
        <div className="bg-white border border-[#E4E2DA] rounded-2xl overflow-hidden">
          {/* Horizontal scrollable tabs on mobile, clean bar on desktop */}
          <div
            role="tablist"
            aria-label="Home areas"
            className="flex overflow-x-auto border-b border-[#E4E2DA] bg-[#FAFAF8]"
          >
            {CHECKLIST_ROOMS.map((room) => {
              const isSelected = room.id === activeRoom;
              return (
                <button
                  key={room.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveRoom(room.id)}
                  className={`px-5 sm:px-6 py-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-11 ${
                    isSelected
                      ? 'border-[#1B4D3E] text-[#161B18] bg-white'
                      : 'border-transparent text-[#525B56] hover:text-[#161B18]'
                  }`}
                >
                  {room.label}
                </button>
              );
            })}
          </div>

          <div className="p-5 sm:p-7">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-5 mb-5 border-b border-[#E4E2DA]">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#161B18]">
                  {currentRoom.label}
                </h3>
                <p className="text-sm sm:text-base text-[#525B56] mt-1">
                  {currentRoom.summary}
                </p>
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#525B56] tabular-nums shrink-0">
                {tier === 'routine'
                  ? `${currentRoom.routineTasks.length} standard checkpoints`
                  : `${currentRoom.routineTasks.length + currentRoom.deepTasks.length} total checkpoints`}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Core Routine Tasks */}
              <div>
                <h4 className="text-sm font-semibold text-[#161B18] mb-4">
                  Included in Every Routine Visit
                </h4>
                <ul className="space-y-3">
                  {currentRoom.routineTasks.map((task) => (
                    <li key={task} className="flex items-start gap-3 text-sm text-[#525B56]">
                      <Check
                        className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Deep & Make-Ready Upgrade Tasks */}
              <div
                className={`rounded-xl p-5 sm:p-6 border transition-colors ${
                  tier === 'deep'
                    ? 'bg-[#FAFAF8] border-[#1B4D3E]/35'
                    : 'bg-[#FAFAF8]/60 border-[#E4E2DA]'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <h4 className="text-sm font-semibold text-[#161B18]">
                    Added in Deep &amp; Make-Ready Cleans
                  </h4>
                  <span className="text-xs font-medium text-[#1B4D3E]">
                    {tier === 'deep' ? 'Active in view' : 'Upgrade detail'}
                  </span>
                </div>
                <ul className="space-y-3">
                  {currentRoom.deepTasks.map((task) => (
                    <li
                      key={task}
                      className={`flex items-start gap-3 text-sm ${
                        tier === 'deep' ? 'text-[#161B18]' : 'text-[#525B56]'
                      }`}
                    >
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          tier === 'deep' ? 'text-[#1B4D3E]' : 'text-[#525B56]/60'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
