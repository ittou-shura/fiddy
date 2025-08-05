// screens/AnalyticsScreen.js
import { BASE_URL} from '@env';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BarChart, LineChart } from 'react-native-chart-kit';
import { PieChart } from 'react-native-svg-charts';
import { useBank } from '../context/BankContext';

const screenWidth = Dimensions.get('window').width;

const expenditureData = {
  labels: ['Food', 'Travel', 'Shop', 'Bills', 'Other'],
  datasets: [
    {
      data: [350, 220, 480, 300, 150],
    },
  ],
};

const chartConfig = {
  backgroundGradientFrom: '#1c1c23',
  backgroundGradientTo: '#1c1c23',
  fillShadowGradient: '#e05d8d',
  fillShadowGradientOpacity: 1,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
  labelColor: () => '#aaa',
  propsForBackgroundLines: {
    stroke: '#333',
  },
};

export default function AnalyticsScreen({ navigation }) {
  const { balanceHistory } = useBank();
  const [riskCounts, setRiskCounts] = useState({ low: 0, mid: 0, high: 0 });
  const [loading, setLoading] = useState(true);

  const lineChartData = {
    labels: balanceHistory.map((entry) => entry.date),
    datasets: [
      {
        data: balanceHistory.map((entry) => entry.value),
        strokeWidth: 2,
        color: () => '#e05d8d',
      },
    ],
  };

  useEffect(() => {
    const fetchRiskLevels = async () => {
      try {
        const res = await fetch(`${BASE_URL}/transactions`);
        const data = await res.json();

        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);

        const counts = { low: 0, mid: 0, high: 0 };

        data.forEach((txn) => {
          const date = new Date(txn.time || txn.created_at);
          if (date >= oneMonthAgo) {
            const risk = (txn.risk_level || '').toLowerCase();
            if (risk === 'low') counts.low += 1;
            else if (risk === 'medium' || risk === 'mid') counts.mid += 1;
            else if (risk === 'high') counts.high += 1;
          }
        });

        setRiskCounts(counts);
      } catch (err) {
        console.error('Failed to fetch risk levels:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRiskLevels();
  }, []);

  const total = riskCounts.low + riskCounts.mid + riskCounts.high;
  const pieData =
    total === 0
      ? []
      : [
          {
            key: 'Low',
            value: riskCounts.low,
            svg: { fill: '#00e676' },
          },
          {
            key: 'Mid',
            value: riskCounts.mid,
            svg: { fill: '#ffeb3b' },
          },
          {
            key: 'High',
            value: riskCounts.high,
            svg: { fill: '#ef5350' },
          },
        ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Analytics</Text>
        <View style={{ width: 26 }} />
      </View>

      {/* Line Chart */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Bank Balance Over Time</Text>
        <LineChart
          data={lineChartData}
          width={screenWidth - 60}
          height={220}
          chartConfig={chartConfig}
          bezier
          withDots
          withInnerLines={false}
          withShadow
          style={styles.chart}
        />
      </View>

      {/* Bar Chart */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Expenditure by Category</Text>
        <BarChart
          data={expenditureData}
          width={screenWidth - 60}
          height={220}
          chartConfig={chartConfig}
          fromZero
          showBarTops={false}
          withInnerLines={false}
          style={styles.chart}
        />
      </View>

      {/* Pie Chart */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Risk Levels This Month</Text>
        {loading ? (
          <ActivityIndicator size="large" color="#e05d8d" />
        ) : total === 0 ? (
          <Text style={styles.emptyText}>No transactions this month</Text>
        ) : (
          <>
            <PieChart
              style={styles.pieChart}
              data={pieData}
              outerRadius={'95%'}
              innerRadius={'60%'}
              padAngle={0.03}
              animate
              animationDuration={600}
              sort={(a, b) => b.value - a.value}
            />
            <View style={styles.pieLegend}>
              <View style={styles.legendRow}>
                <View style={[styles.dot, { backgroundColor: '#00e676' }]} />
                <Text style={styles.legendText}>Low: {riskCounts.low}</Text>
              </View>
              <View style={styles.legendRow}>
                <View style={[styles.dot, { backgroundColor: '#ffeb3b' }]} />
                <Text style={styles.legendText}>Med.: {riskCounts.mid}</Text>
              </View>
              <View style={styles.legendRow}>
                <View style={[styles.dot, { backgroundColor: '#ef5350' }]} />
                <Text style={styles.legendText}>High: {riskCounts.high}</Text>
              </View>
            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f0f14', paddingTop: 48 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 24,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#1c1c23',
    borderRadius: 20,
    padding: 20,
    marginHorizontal: 20,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  cardTitle: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 17,
    marginBottom: 12,
  },
  chart: {
    borderRadius: 20,
  },
  pieChart: {
    height: 180,
    marginBottom: 20,
  },
  emptyText: {
    color: '#aaa',
    textAlign: 'center',
    marginTop: 40,
    fontSize: 14,
  },
  pieLegend: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 10,
    paddingHorizontal: 10,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendText: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '500',
  },
});
