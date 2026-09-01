using FluentValidation;
using FluentValidation.AspNetCore;
using HabitTrackerBE.DTO.HabitEntry;

namespace HabitTrackerBE.Validators
{
    public class GetMonthQueryValidator: AbstractValidator<GetMonthQueryDto>
    {
        public GetMonthQueryValidator() {
            RuleFor(x => x.Month).InclusiveBetween(1, 12);
            RuleFor(x => x.Year).InclusiveBetween(2000, 2100);
        }
    }
}
