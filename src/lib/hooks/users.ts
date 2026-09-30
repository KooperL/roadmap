import { fetchStatus, usersState } from '../app/stores';
import { logger } from '../logger';
import { pb } from '../pocketbase';

export const getUsers = async () => {
	try {
		logger.info('getUsers hook', 'Hook called');
		usersState.update((state) => ({
			status: fetchStatus.loading,
			errorMessage: undefined,
			data: undefined
		}));
		const users = await pb.collection('users').getFullList({ sort: 'name' });
		usersState.update((state) => ({
			errorMessage: undefined,
			status: fetchStatus.success,
			data: users
		}));
		logger.debug('getUsers hook', 'Users fetched');
	} catch (e: any) {
		logger.error('getUsers hook', e.message);
		usersState.update((state) => ({
			status: fetchStatus.error,
			data: undefined,
			errorMessage: e.message
		}));
	}
};

export const resetGetUsers = () => {
	logger.info('resetGetUsers hook', 'Hook called');
	usersState.update((state) => ({
		status: fetchStatus.idle,
		errorMessage: undefined,
		data: undefined
	}));
};
