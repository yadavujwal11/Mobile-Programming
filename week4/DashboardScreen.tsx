import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type ServiceCardProps = {
  label: string;
  icon: React.ReactNode;
};

const ServiceCard = ({ label, icon }: ServiceCardProps) => (
  <View style={styles.serviceCard}>
    <View style={styles.serviceIconWrap}>{icon}</View>
    <Text style={styles.serviceText}>{label}</Text>
  </View>
);

const OilIcon = () => (
  <View style={styles.oilIcon}>
    <View style={styles.oilTop} />
    <View style={styles.oilMid} />
    <View style={styles.oilBottom} />
  </View>
);

const ServiceIcon = () => (
  <View style={styles.gearIcon}>
    <View style={styles.gearBarHorizontal} />
    <View style={styles.gearBarVertical} />
    <View style={styles.gearCenter} />
  </View>
);

const EmergencyIcon = () => (
  <View style={styles.lightWrap}>
    <View style={styles.lightTop} />
    <View style={styles.lightBody} />
  </View>
);

const TyreIcon = () => (
  <View style={styles.tyreIcon}>
    <View style={styles.tyreInner} />
  </View>
);

const BatteryIcon = () => (
  <View style={styles.batteryIcon}>
    <View style={styles.batteryTop} />
    <View style={styles.batteryFill} />
  </View>
);

const SnowflakeIcon = () => (
  <View style={styles.snowflakeWrap}>
    <View style={styles.snowLineVertical} />
    <View style={styles.snowLineHorizontal} />
    <View style={styles.snowLineDiagonalA} />
    <View style={styles.snowLineDiagonalB} />
  </View>
);

const BottomNavItem = ({
  active,
  label,
  icon,
}: {
  active?: boolean;
  label: string;
  icon: React.ReactNode;
}) => (
  <View style={styles.navItem}>
    {icon}
    <Text style={[styles.navLabel, active && styles.navLabelActive]}>{label}</Text>
    {active ? <View style={styles.navActiveBar} /> : null}
  </View>
);

const DashboardScreen = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <View style={styles.phoneFrame}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.heroSection}>
            <View style={styles.topRow}>
              <Text style={styles.locationText}>Kathmandu, Baneshwor</Text>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>R</Text>
              </View>
            </View>

            <Text style={styles.greeting}>Hello, Ramesh</Text>

            <View style={styles.searchBox}>
              <Text style={styles.searchIcon}>Q</Text>
              <Text style={styles.searchText}>Search mechanics or services...</Text>
            </View>
          </View>

          <View style={styles.contentSection}>
            <View style={styles.sosCard}>
              <View style={styles.sosTextWrap}>
                <View style={styles.sosBadge}>
                  <Text style={styles.sosBadgeText}>SOS</Text>
                </View>
                <Text style={styles.sosTitle}>Breakdown on Highway?</Text>
                <Text style={styles.sosSubtitle}>Tap SOS  nearest mechanic alert</Text>
              </View>
              <View style={styles.sosButton}>
                <Text style={styles.sosButtonText}>SOS</Text>
              </View>
            </View>

            <Text style={styles.sectionTitle}>OUR SERVICES</Text>

            <View style={styles.servicesGrid}>
              <ServiceCard label="Oil Change" icon={<OilIcon />} />
              <ServiceCard label="Full Service" icon={<ServiceIcon />} />
              <ServiceCard label="Emergency Repair" icon={<EmergencyIcon />} />
              <ServiceCard label="Tyre Puncture" icon={<TyreIcon />} />
              <ServiceCard label="Battery Check" icon={<BatteryIcon />} />
              <ServiceCard label="AC Repair" icon={<SnowflakeIcon />} />
            </View>
          </View>
        </ScrollView>

        <View style={styles.bottomNav}>
          <BottomNavItem
            active
            label="Home"
            icon={<View style={styles.homeIcon}><View style={styles.homeGrid} /></View>}
          />
          <BottomNavItem
            label="Services"
            icon={<Text style={styles.navEmoji}>O</Text>}
          />
          <BottomNavItem
            label="Bookings"
            icon={<View style={styles.bookingIcon}><View style={styles.bookingLine} /></View>}
          />
          <BottomNavItem
            label="Profile"
            icon={<View style={styles.profileIcon}><View style={styles.profileHead} /></View>}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1f1f1f',
  },
  phoneFrame: {
    flex: 1,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 12,
    borderRadius: 34,
    backgroundColor: '#ffffff',
    overflow: 'hidden',
  },
  scrollContent: {
    paddingBottom: 110,
  },
  heroSection: {
    backgroundColor: '#f45109',
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 34,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  locationText: {
    color: '#fff4eb',
    fontSize: 14,
    fontWeight: '500',
    maxWidth: '72%',
  },
  avatar: {
    width: 66,
    height: 66,
    borderRadius: 33,
    backgroundColor: '#ff8a57',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 30,
    fontWeight: '600',
  },
  greeting: {
    color: '#ffffff',
    fontSize: 25,
    fontWeight: '800',
    marginBottom: 26,
  },
  searchBox: {
    backgroundColor: '#ffffff',
    borderRadius: 18,
    paddingHorizontal: 20,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIcon: {
    fontSize: 30,
    marginRight: 14,
    color: '#1d2430',
    fontWeight: '700',
  },
  searchText: {
    color: '#8b8b8b',
    fontSize: 18,
    lineHeight: 30,
    flex: 1,
  },
  contentSection: {
    paddingHorizontal: 24,
    paddingTop: 22,
  },
  sosCard: {
    borderWidth: 1.5,
    borderColor: '#f45109',
    borderRadius: 20,
    backgroundColor: '#fff5ef',
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
  },
  sosTextWrap: {
    flex: 1,
    paddingRight: 16,
  },
  sosBadge: {
    width: 24,
    height: 24,
    backgroundColor: '#f45109',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  sosBadgeText: {
    color: '#ffffff',
    fontSize: 8,
    fontWeight: '800',
  },
  sosTitle: {
    color: '#ea4d0a',
    fontSize: 18,
    lineHeight: 28,
    fontWeight: '800',
    marginBottom: 4,
  },
  sosSubtitle: {
    color: '#8c8c8c',
    fontSize: 15,
    lineHeight: 32,
  },
  sosButton: {
    width: 76,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#f45109',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sosButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
  sectionTitle: {
    color: '#909090',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 3,
    marginBottom: 18,
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
  },
  serviceCard: {
    width: '30.5%',
    minHeight: 154,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#e7e7e7',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    paddingVertical: 18,
  },
  serviceIconWrap: {
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  serviceText: {
    textAlign: 'center',
    color: '#555555',
    fontSize: 14,
    lineHeight: 22,
  },
  oilIcon: {
    alignItems: 'center',
  },
  oilTop: {
    width: 28,
    height: 10,
    borderRadius: 10,
    backgroundColor: '#f45109',
    borderWidth: 3,
    borderColor: '#111111',
  },
  oilMid: {
    width: 28,
    height: 13,
    backgroundColor: '#f45109',
    borderLeftWidth: 3,
    borderRightWidth: 3,
    borderColor: '#111111',
    marginTop: -1,
  },
  oilBottom: {
    width: 28,
    height: 14,
    borderRadius: 10,
    backgroundColor: '#f45109',
    borderWidth: 3,
    borderColor: '#111111',
    marginTop: -1,
  },
  gearIcon: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gearBarHorizontal: {
    position: 'absolute',
    width: 34,
    height: 12,
    borderWidth: 3,
    borderColor: '#111111',
    backgroundColor: '#ececec',
  },
  gearBarVertical: {
    position: 'absolute',
    width: 12,
    height: 34,
    borderWidth: 3,
    borderColor: '#111111',
    backgroundColor: '#ececec',
  },
  gearCenter: {
    width: 10,
    height: 10,
    backgroundColor: '#ffffff',
    borderWidth: 3,
    borderColor: '#111111',
  },
  lightWrap: {
    alignItems: 'center',
  },
  lightTop: {
    width: 16,
    height: 8,
    backgroundColor: '#ef3151',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderWidth: 3,
    borderColor: '#111111',
    borderBottomWidth: 0,
  },
  lightBody: {
    width: 34,
    height: 22,
    backgroundColor: '#ef3151',
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    borderWidth: 3,
    borderColor: '#111111',
    marginTop: -1,
  },
  tyreIcon: {
    width: 22,
    height: 34,
    borderWidth: 3,
    borderColor: '#111111',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tyreInner: {
    width: 8,
    height: 20,
    backgroundColor: '#f6f6f6',
  },
  batteryIcon: {
    width: 28,
    height: 38,
    borderWidth: 3,
    borderColor: '#111111',
    borderRadius: 4,
    backgroundColor: '#39d533',
    alignItems: 'center',
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  batteryTop: {
    position: 'absolute',
    top: -5,
    width: 12,
    height: 5,
    backgroundColor: '#111111',
    borderTopLeftRadius: 2,
    borderTopRightRadius: 2,
  },
  batteryFill: {
    width: '100%',
    height: '100%',
    backgroundColor: '#39d533',
  },
  snowflakeWrap: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },
  snowLineVertical: {
    position: 'absolute',
    width: 4,
    height: 34,
    backgroundColor: '#44d7ff',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#111111',
  },
  snowLineHorizontal: {
    position: 'absolute',
    width: 34,
    height: 4,
    backgroundColor: '#44d7ff',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#111111',
  },
  snowLineDiagonalA: {
    position: 'absolute',
    width: 34,
    height: 4,
    backgroundColor: '#44d7ff',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#111111',
    transform: [{ rotate: '45deg' }],
  },
  snowLineDiagonalB: {
    position: 'absolute',
    width: 34,
    height: 4,
    backgroundColor: '#44d7ff',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#111111',
    transform: [{ rotate: '-45deg' }],
  },
  bottomNav: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 14,
    paddingBottom: 12,
    paddingHorizontal: 8,
  },
  navItem: {
    width: '24%',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 64,
  },
  navLabel: {
    fontSize: 12,
    color: '#707070',
    marginTop: 6,
  },
  navLabelActive: {
    color: '#f45109',
  },
  navActiveBar: {
    position: 'absolute',
    top: -15,
    width: '78%',
    height: 3,
    backgroundColor: '#f45109',
  },
  homeIcon: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#111111',
    justifyContent: 'center',
    alignItems: 'center',
  },
  homeGrid: {
    width: 12,
    height: 12,
    borderWidth: 1,
    borderColor: '#111111',
  },
  navEmoji: {
    fontSize: 24,
    color: '#111111',
    fontWeight: '700',
  },
  bookingIcon: {
    width: 22,
    height: 26,
    borderWidth: 2,
    borderColor: '#111111',
    borderRadius: 3,
    paddingTop: 6,
    alignItems: 'center',
  },
  bookingLine: {
    width: 12,
    height: 2,
    backgroundColor: '#111111',
  },
  profileIcon: {
    width: 26,
    height: 24,
    alignItems: 'center',
    justifyContent: 'flex-end',
    borderBottomWidth: 2,
    borderBottomColor: '#111111',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  profileHead: {
    position: 'absolute',
    top: 0,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#111111',
  },
});
