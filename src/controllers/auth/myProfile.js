
import { Router } from "express";
import userModel from "../../model/userModel.js";
import { send, setErrMsg } from "../../helper/responseHelper.js";
import { RESPONSE } from "../../config/global.js";
import { BASE_URL, STATUS } from "../../config/constant.js";
import { authenticate } from "../../middleware/authenticate.js";

let router = Router();

export default router.get("/", authenticate, async (req, res) => {
  try {

    let query = {
      status: STATUS.ACTIVE,
      _id: req.user.user_id,
    };

    let data = await userModel.findOne(query, { password: 0, __v: 0 });

    if (!data) {
      return send(res, setErrMsg(RESPONSE.NOT_FOUND, "User Details"));
    }

    let userData = {
      ...data.toJSON(),
      image: data.image ? BASE_URL + "uploads/" + data.image : null,
    };

    return send(res, RESPONSE.SUCCESS, userData);

  } catch (error) {
    console.log("My Profile error", error);
    return send(res, RESPONSE.ERROR);
  }
});
