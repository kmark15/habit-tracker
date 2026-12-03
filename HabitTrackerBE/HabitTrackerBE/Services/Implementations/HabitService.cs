using AutoMapper;
using HabitTrackerBE.Common;
using HabitTrackerBE.DTO.Habit;
using HabitTrackerBE.Models;
using HabitTrackerBE.Repositories.Interfaces;
using HabitTrackerBE.Services.Interfaces;
using Microsoft.AspNetCore.Http.HttpResults;
using System.Runtime.CompilerServices;
using System.Xml;

namespace HabitTrackerBE.Services.Implementations
{
    public class HabitService: IHabitService
    {
        private readonly IHabitRepository _repo;
        private readonly IHabitEntryRepository _entryRepo;
        private readonly IMapper _mapper;
        public HabitService(IHabitRepository repo, IHabitEntryRepository entryrepo, IMapper mapper) {
            _repo = repo;
            _entryRepo = entryrepo;
            _mapper = mapper;
        }

        public List<Habit> GetHabits(int userId) {
            return _repo.GetHabits(userId);
        }

        public Habit CreateHabit(int userId, CreateHabitDto dto) {
            var habit = new Habit
            {
                Name = dto.Title,
                Description = dto.Description,
                UserId = userId,
                CreatedAt = DateTime.Now,
                IsActive = true,
                IsMandatory = dto.IsMandatory,
            };
            _repo.AddHabit(habit);
            _repo.save();
            return habit;
        }

        public bool DeleteHabitById(int id, int userId) {
            var habit = _repo.GetById(id, userId);
            if (habit == null) return false;
            _repo.Delete(habit);
            _repo.save();
            return true;
        }

        public async Task<List<TodayHabitDto>> GetTodayHabits(int userId)
        {
            var today = DateTime.UtcNow.Date;

            var habits = await _repo.GetActiveHabits(userId);
            var entries = await _entryRepo.GetByDate(userId, today);

            var result = habits.Select(h =>
            {
                var dto = _mapper.Map<TodayHabitDto>(h);

                dto.IsCompleted = entries.Any(e => e.HabitId == h.Id && e.IsCompleted);

                return dto;
            }).ToList();

            return result;
        }

        public  bool UpdateHabitById(int id, int userId, UpdateHabitDto dto) {

            var habit = _repo.GetById(id, userId);
            if (habit == null)
                return false;
            habit.Name = dto.Name;
            habit.Description = dto.Description;
            habit.IsActive = dto.IsActive;
            habit.IsMandatory = dto.IsMandatory;

            _repo.Update(habit);
            _repo.save();
            return true;
        }

    }
}
