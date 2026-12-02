import {useQuery,useMutation,useQueryClient} from '@tanstack/react-query';
import {getSites,getActions,addAction,updateAction} from '../data/repository';
export const useSites=()=>useQuery({queryKey:['sites'],queryFn:getSites});
export const useActions=()=>useQuery({queryKey:['actions'],queryFn:getActions});
export function useActionMutation(update=false){const client=useQueryClient();return useMutation({mutationFn:update?updateAction:addAction,onSuccess:()=>client.invalidateQueries({queryKey:['actions']})});}
