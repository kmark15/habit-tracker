using FluentValidation;
using HabitTrackerBE.DTO.HabitEntry;
namespace HabitTrackerBE.Validators
{
    public class ToggleHabitEntryValidator: AbstractValidator<ToggleHabitEntryDto>
    {
        public ToggleHabitEntryValidator() {
            RuleFor(x => x.HabitId).GreaterThan(0).WithMessage("Habit Id must be valid");

            RuleFor(x => x.Date).NotEmpty().LessThanOrEqualTo(DateTime.Now)
                .WithMessage("Date cannot be in future");
        }
    }
}
