export async function fetchSettings() {
  return {
    systemName: 'TaskFlow',
    description: 'Project management made simple',
    logoUrl: 'https://placehold.co/100x100?text=Logo',
    theme: 'light',
    primaryColor: '#3b82f6',
    notificationsEnabled: true,
    defaultRole: 'Member',
  };
}

export async function updateSettings(updated: any) {
  console.log('Updated settings:', updated);
  return { success: true };
}
