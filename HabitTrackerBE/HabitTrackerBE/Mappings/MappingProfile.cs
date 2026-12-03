using AutoMapper;
using HabitTrackerBE.DTO.Habit;
using HabitTrackerBE.DTO.HabitEntry;
using HabitTrackerBE.Models;

namespace HabitTrackerBE.Mappings
{
    public class MappingProfile: Profile
    {
        public MappingProfile() {
            CreateMap<HabitEntry, HabitEntryDto>();
            CreateMap<ToggleHabitEntryDto, HabitEntry>();
            CreateMap<Habit, TodayHabitDto>()
                .ForMember(dest => dest.HabitId, opt => opt.MapFrom(src => src.Id))
                .ForMember(dest => dest.Title, opt => opt.MapFrom(src => src.Name));
            CreateMap<UpdateHabitDto, Habit>();
        }
    }
}
