using AutoMapper;
using AutoMapper.Configuration.Annotations;
using HabitTrackerBE.DTO.HabitEntry;
using HabitTrackerBE.Models;
using HabitTrackerBE.Repositories.Interfaces;
using HabitTrackerBE.Services.Interfaces;
using System.Linq.Expressions;
using System.Xml;

namespace HabitTrackerBE.Services.Implementations
{
    public class HabitEntryService: IHabitEntryService
    {
        public readonly IHabitRepository _habitRepo;
        public readonly IHabitEntryRepository _repo;
        public readonly IMapper _mapper;
        public HabitEntryService(IHabitEntryRepository repo,
            IHabitRepository habitRepo, IMapper mapper) {
            _repo = repo;
            _habitRepo = habitRepo;
            _mapper = mapper;
        }

        public async Task<HabitEntryDto> Toggle(ToggleHabitEntryDto dto, int userId) {
            var existing = await _repo.GetByHabitAndDate(dto.HabitId, dto.Date, userId);
            if (existing != null) {
                existing.IsCompleted = !existing.IsCompleted;
                await _repo.save();
                return _mapper.Map<HabitEntryDto>(existing);
            }
            var newEntry = _mapper.Map<HabitEntry>(dto);
            newEntry.UserId = userId;
            newEntry.IsCompleted = true;
            await _repo.Add(newEntry);
            await _repo.save();

            return _mapper.Map<HabitEntryDto>(newEntry);

        }

        public async Task<List<HabitEntryCalendarDto>> GetMonthly(int userId, int month, int year) {
            var entries = await _repo.GetEntriesByMonth(userId, month, year);
            var habits = await _habitRepo.GetUserHabits(userId);

            var daysInMonth = DateTime.DaysInMonth(year, month);
            var result = new List<HabitEntryCalendarDto>();
            for (int day = 1; day <= daysInMonth; day++) {
                var date = new DateTime(year, month, day);
                var dayEntries = entries.Where(x => x.Date.Date == date);

                var habitStatuses = habits.Select(h =>
                {
                    var entry = dayEntries.FirstOrDefault(x => h.Id == x.HabitId);

                    return new HabitStatusDto
                    {
                        HabitId = h.Id,
                        HabitName = h.Name,
                        IsCompleted = entry?.IsCompleted ?? false,
                        IsMandatory = h.IsMandatory
                    };
                }).ToList();

                result.Add(new HabitEntryCalendarDto
                {
                    Date = date,
                    TotalHabits = habits.Count,
                    CompletedCount = habitStatuses.Count(x => x.IsCompleted),
                    Habits = habitStatuses
                });
            }
            return result;
        }


        public async Task<List<WeekStatusDto>> GetWeekStatus(int userId) {
            var today = DateTime.UtcNow.Date;
            var start = today.AddDays(-6);

            var habits = await _habitRepo.GetActiveHabits(userId);
            var mandatoryIds = habits.Where(h => h.IsMandatory).Select(h => h.Id).ToList();

            var entries = await _repo.GetRange(userId, start, today);
            var result = new List<WeekStatusDto>();

            for (int i = 0; i < 7; i++)
            {
                var date = start.AddDays(i);
                var dayEntries = entries.Where(e => e.Date.Date == date).ToList();

                if (!dayEntries.Any())
                {
                    result.Add(new WeekStatusDto { Date = date, Status = "none" });
                    continue;
                }

                var completedMandatory = dayEntries.Where(e => e.IsCompleted && mandatoryIds.Contains(e.HabitId)).Select(e => e.HabitId).Distinct().Count();

                if (mandatoryIds.Count > 0 && completedMandatory == mandatoryIds.Count)
                    result.Add(new WeekStatusDto { Date = date, Status = "Success" });
                else
                    result.Add(new WeekStatusDto { Date = date, Status = "fail" });
            }
            return result;
        }

        public async Task<WeekProductivityDto> GetWeekProductivity(int userId)
        {
            var today = DateTime.UtcNow.Date;
            var start = today.AddDays(-6);

            var habits = await _habitRepo.GetActiveHabits(userId);
            var entries = await _repo.GetRange(userId, start, today);

            int completed = 0;
            int missed = 0;
            int pending = 0;

            for (int i = 0; i < 7; i++)
            {
                var date = start.AddDays(i);
                var dayEntries = entries.Where(e => e.Date.Date == date).ToList();
                var dayHabits = habits.Where(h => h.CreatedAt.Date <= date).ToList();

                foreach (var habit in dayHabits)
                {
                    var entry = dayEntries.FirstOrDefault(e => e.HabitId == habit.Id);
                    if (entry != null)
                    {
                        if (entry.IsCompleted)
                            completed++;
                        else
                            missed++;
                    }
                    else
                    {
                        pending++;
                    }
                }
            }

            int total = completed + missed + pending;
            double completionRate = total > 0 ? Math.Round((double)completed / total * 100, 1) : 0;

            return new WeekProductivityDto
            {
                Completed = completed,
                Missed = missed,
                Pending = pending,
                Total = total,
                CompletionRate = completionRate
            };
        }
    }
}
