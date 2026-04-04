import axios from "axios";
import { useEffect } from "react";
import { serverUrl } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { setMyCreatorData } from "../redux/creatorSlice";

function useGetMyCreator() {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.user);

  useEffect(() => {
    if (!userData) return;

    // ✅ FIXED: check isCreator instead of role
    if (!userData?.isCreator) return;

    const fetchCreator = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/api/creator/get-creator`,
          { withCredentials: true }
        );
        dispatch(setMyCreatorData(result.data));
      } catch (error) {
        console.log(
          "Get My Creator Error:",
          error.response?.data || error.message
        );
      }
    };

    fetchCreator();
  }, [userData, dispatch]);
}

export default useGetMyCreator;