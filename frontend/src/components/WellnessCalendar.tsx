import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Flame } from "lucide-react";

interface WellnessCalendarProps {
  streak: number;
}

export const WellnessCalendar = ({ streak }: WellnessCalendarProps) => {
  // Generate calendar data for the current month
  const generateCalendarData = () => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const currentDate = today.getDate();
    
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const calendar = [];
    
    // Get activity data from localStorage
    const getActivityData = () => {
      const stored = localStorage.getItem('wellnessActivity');
      if (!stored) return {};
      try {
        return JSON.parse(stored);
      } catch {
        return {};
      }
    };

    const activityData = getActivityData();
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      calendar.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const dateKey = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const hasActivity = !!activityData[dateKey];
      const isToday = day === currentDate;
      const isInStreak = day >= currentDate - streak + 1 && day <= currentDate;
      
      calendar.push({
        day,
        hasActivity,
        isToday,
        isInStreak
      });
    }
    
    return calendar;
  };

  const calendarData = generateCalendarData();
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const today = new Date();

  return (
    <Card className="card-wellness">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center">
          <Calendar className="w-5 h-5 mr-2" />
          Wellness Calendar
        </h3>
        <Badge className="bg-destructive/20 text-destructive flex items-center">
          <Flame className="w-4 h-4 mr-1" />
          {streak} day streak
        </Badge>
      </div>

      <div className="mb-4">
        <h4 className="text-center font-medium text-primary">
          {monthNames[today.getMonth()]} {today.getFullYear()}
        </h4>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div key={day} className="text-center text-xs font-medium text-muted-foreground p-1">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarData.map((dayData, index) => {
          if (!dayData) {
            return <div key={index} className="aspect-square"></div>;
          }

          const { day, hasActivity, isToday, isInStreak } = dayData;

          return (
            <div
              key={day}
              className={`
                aspect-square flex items-center justify-center text-xs rounded-md transition-colors
                ${isToday 
                  ? 'bg-primary text-primary-foreground font-bold' 
                  : hasActivity 
                    ? isInStreak 
                      ? 'bg-destructive/20 text-destructive border border-destructive/30' 
                      : 'bg-success/20 text-success'
                    : 'bg-muted/30 text-muted-foreground'
                }
                ${hasActivity && !isToday ? 'cursor-pointer hover:scale-110' : ''}
              `}
              title={
                isToday 
                  ? 'Today' 
                  : hasActivity 
                    ? 'Wellness activity completed' 
                    : 'No activity'
              }
            >
              {day}
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex justify-between text-xs text-muted-foreground">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-success/20 rounded mr-2"></div>
            <span>Activity</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-destructive/20 rounded mr-2"></div>
            <span>Streak</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-primary rounded mr-2"></div>
            <span>Today</span>
          </div>
        </div>
      </div>
    </Card>
  );
};