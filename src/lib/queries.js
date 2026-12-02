import {
    useQuery,
    useMutation,
    useQueryClient,
  } from "@tanstack/react-query";
  
  import {
    getSites,
    getActions,
    addAction,
    updateAction,
    updateEnrollment,
  } from "../data/repository";
  
  // Fetch research sites
  export const useSites = () =>
    useQuery({
      queryKey: ["sites"],
      queryFn: getSites,
    });
  
  // Fetch corrective actions
  export const useActions = () =>
    useQuery({
      queryKey: ["actions"],
      queryFn: getActions,
    });
  
  // Create or update corrective actions
  export function useActionMutation(update = false) {
    const client = useQueryClient();
  
    return useMutation({
      mutationFn: update ? updateAction : addAction,
  
      onSuccess: () =>
        client.invalidateQueries({
          queryKey: ["actions"],
        }),
    });
  }
  
  // Update patient enrollment
  export function useEnrollmentMutation() {
    const client = useQueryClient();
  
    return useMutation({
      mutationFn: updateEnrollment,
  
      onSuccess: (updatedSite) => {
        client.setQueryData(["sites"], (currentSites) =>
          currentSites?.map((site) =>
            site.id === updatedSite.id
              ? updatedSite
              : site,
          ),
        );
  
        return client.invalidateQueries({
          queryKey: ["sites"],
        });
      },
    });
  }