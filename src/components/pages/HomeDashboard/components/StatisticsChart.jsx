import React from 'react';
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Brush
} from 'recharts';
import { formatChartDate } from '../../../../utils/dateUtils';
import { CHART_VIEWS } from '../../../../utils/constants';
import Button from '../../../shared/Button/Button';
import styles from './StatisticsChart.module.css';

function StatisticsChart({ 
  statistics, 
  sprint, 
  chartView = CHART_VIEWS.TASKS,
  onChartViewChange,
  onExport 
}) {
  if (!statistics || !statistics.burndownData) {
    return (
      <div className={styles.empty}>
        <p>Нет данных для отображения графика</p>
      </div>
    );
  }

  /**
   * Кастомизация всплывающей подсказки (на русском)
   */
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const isTasksView = chartView === CHART_VIEWS.TASKS;
      return (
        <div className={styles.tooltip}>
          <div className={styles.tooltipDate}>📅 {formatChartDate(label)}</div>
          {payload.map((entry, index) => {
            let labelText = entry.name;
            if (isTasksView) {
              const labels = {
                remaining: 'Осталось задач',
                completed: 'Выполнено задач',
                ideal: 'Идеальный тренд'
              };
              labelText = labels[entry.name] || entry.name;
            } else {
              const labels = {
                remaining: 'Осталось часов',
                completed: 'Выполнено часов',
                ideal: 'Идеальный тренд'
              };
              labelText = labels[entry.name] || entry.name;
            }
            return (
              <div key={index} className={styles.tooltipItem}>
                <span className={styles.tooltipColor} style={{ color: entry.color }}>
                  ●
                </span>
                <span className={styles.tooltipLabel}>{labelText}:</span>
                <span className={styles.tooltipValue}>{entry.value}</span>
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  // Подготовка данных в зависимости от выбранного вида
  const prepareChartData = () => {
    const isTasksView = chartView === CHART_VIEWS.TASKS;
    
    return statistics.burndownData.map(item => ({
      date: item.date,
      remaining: isTasksView ? item.remainingTasks : item.remainingHours,
      completed: isTasksView ? item.completedTasks : item.completedHours,
      ideal: isTasksView ? item.idealTasks : item.idealHours
    }));
  };

  const chartData = prepareChartData();

  const formatXAxis = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit' });
  };

  // Получение итоговых значений
  const getStats = () => {
    const isTasksView = chartView === CHART_VIEWS.TASKS;
    const lastItem = statistics.burndownData[statistics.burndownData.length - 1];
    
    return {
      total: isTasksView ? statistics.totalIssues : statistics.totalHours,
      completed: isTasksView ? statistics.closedIssues : statistics.completedHours,
      remaining: isTasksView 
        ? (lastItem?.remainingTasks || 0) 
        : (lastItem?.remainingHours || 0),
      inProgress: isTasksView 
        ? (statistics.totalIssues - statistics.closedIssues) 
        : (statistics.totalHours - statistics.completedHours)
    };
  };

  const stats = getStats();

  // Русские названия для легенды
  const legendFormatter = (value) => {
    const labels = {
      remaining: chartView === CHART_VIEWS.TASKS ? 'Осталось задач' : 'Осталось часов',
      completed: chartView === CHART_VIEWS.TASKS ? 'Выполнено задач' : 'Выполнено часов',
      ideal: 'Идеальный тренд'
    };
    return labels[value] || value;
  };

  return (
    <div className={styles.chartContainer}>
      <div className={styles.chartHeader}>
        <h3 className={styles.chartTitle}>📈 Диаграмма сгорания задач</h3>
        <div className={styles.chartControls}>
          <div className={styles.viewButtons}>
            <Button
              variant={chartView === CHART_VIEWS.TASKS ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => onChartViewChange && onChartViewChange(CHART_VIEWS.TASKS)}
            >
              По задачам
            </Button>
            <Button
              variant={chartView === CHART_VIEWS.HOURS ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => onChartViewChange && onChartViewChange(CHART_VIEWS.HOURS)}
            >
              По часам
            </Button>
          </div>
          {onExport && (
            <Button variant="outline" size="sm" onClick={onExport}>
              📥 Экспорт CSV
            </Button>
          )}
        </div>
      </div>

      <div className={styles.chartWrapper}>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart
            data={chartData}
            margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
            
            <XAxis
              dataKey="date"
              tickFormatter={formatXAxis}
              stroke="var(--text-secondary)"
              fontSize={12}
              label={{ 
                value: 'Дата', 
                position: 'bottom', 
                offset: 0,
                style: { fill: 'var(--text-secondary)', fontSize: 12 }
              }}
            />
            
            <YAxis
              stroke="var(--text-secondary)"
              fontSize={12}
              label={{
                value: chartView === CHART_VIEWS.TASKS ? 'Количество задач' : 'Часы',
                angle: -90,
                position: 'insideLeft',
                style: { fill: 'var(--text-secondary)', fontSize: 12 }
              }}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            <Legend
              verticalAlign="top"
              height={36}
              formatter={legendFormatter}
            />
            
            <Bar
              dataKey="completed"
              fill="#36b37e"
              name="completed"
              barSize={20}
              radius={[4, 4, 0, 0]}
            />
            
            <Line
              type="monotone"
              dataKey="remaining"
              stroke="#ff5630"
              strokeWidth={2}
              name="remaining"
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />
            
            <Line
              type="monotone"
              dataKey="ideal"
              stroke="#b3bac5"
              strokeWidth={2}
              strokeDasharray="5 5"
              name="ideal"
              dot={false}
            />
            
            <Brush
              dataKey="date"
              height={30}
              stroke="var(--primary)"
              tickFormatter={formatXAxis}
              className={styles.brush}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.chartStats}>
        <div className={styles.statBox}>
          <span className={styles.statLabel}>
            {chartView === CHART_VIEWS.TASKS ? '📊 Всего задач' : '📊 Всего часов'}
          </span>
          <span className={styles.statNumber}>{stats.total || 0}</span>
        </div>
        <div className={styles.statBox}>
          <span className={styles.statLabel}>
            {chartView === CHART_VIEWS.TASKS ? '✅ Выполнено задач' : '✅ Выполнено часов'}
          </span>
          <span className={styles.statNumber} style={{ color: '#36b37e' }}>
            {stats.completed || 0}
          </span>
        </div>
        <div className={styles.statBox}>
          <span className={styles.statLabel}>
            {chartView === CHART_VIEWS.TASKS ? '⚡ В работе' : '⚡ В работе'}
          </span>
          <span className={styles.statNumber} style={{ color: '#ffab00' }}>
            {stats.inProgress || 0}
          </span>
        </div>
        <div className={styles.statBox}>
          <span className={styles.statLabel}>
            {chartView === CHART_VIEWS.TASKS ? '⏳ Осталось задач' : '⏳ Осталось часов'}
          </span>
          <span className={styles.statNumber} style={{ color: '#ff5630' }}>
            {stats.remaining || 0}
          </span>
        </div>
      </div>
    </div>
  );
}

export default StatisticsChart;