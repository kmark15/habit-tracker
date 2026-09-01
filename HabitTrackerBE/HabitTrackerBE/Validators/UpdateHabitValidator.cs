using FluentValidation;
using HabitTrackerBE.DTO.Habit;

namespace HabitTrackerBE.Validators
{
    public class UpdateHabitValidator: AbstractValidator<UpdateHabitDto>
    {
        public UpdateHabitValidator() {
            RuleFor(x => x.Name).NotEmpty().MaximumLength(100);
            RuleFor(x => x.Description).MaximumLength(500);
        }
    }
}
